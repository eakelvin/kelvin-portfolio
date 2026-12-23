import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/ui/header";
import { formatBlogDate, getBlogBySlug, getPublishedBlogs } from "@/utils/blog";

type BlogPageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return getPublishedBlogs().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: BlogPageProps): Metadata {
  const post = getBlogBySlug(params.slug);

  if (!post) {
    return { title: "Blog not found" };
  }

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/blogs/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blogs/${post.slug}`,
      type: "article",
    },
  };
}

function renderContent(content: string, { lead = false }: { lead?: boolean } = {}) {
  return content
    .trim()
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((block, index) => {
      const text = block.trim();

      if (text.startsWith("## ")) {
        return (
          <h2
            key={index}
            className="mt-12 mb-3 text-lg font-semibold tracking-tight text-slate-200"
          >
            {text.replace(/^##\s+/, "")}
          </h2>
        );
      }

      return (
        <p
          key={index}
          className={`leading-relaxed ${
            lead && index === 0
              ? "text-lg text-slate-300"
              : "text-slate-400"
          }`}
        >
          {text}
        </p>
      );
    });
}

export default function BlogPostPage({ params }: BlogPageProps) {
  const post = getBlogBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-tl from-black via-zinc-600/20 to-black text-slate-300">
      <Header activeSection="blogs" />
      <article className="max-w-3xl mx-auto px-6 md:px-12 py-16 lg:py-24">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-teal-300 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          All blogs
        </Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-200 sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-slate-400 leading-relaxed">{post.description}</p>
        {post.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap" aria-label="Tags">
            {post.tags.map((tag) => (
              <li key={tag} className="mr-1.5 mt-2">
                <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                  {tag}
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-10 space-y-6">{renderContent(post.content, { lead: true })}</div>
        {post.body && (
          <div className="mt-8 space-y-6">{renderContent(post.body)}</div>
        )}
      </article>
    </div>
  );
}
