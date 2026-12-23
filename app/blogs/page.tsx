import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { BlogList } from "@/components/blog-list";
import { Header } from "@/components/ui/header";
import { getPublishedBlogs } from "@/utils/blog";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Notes on building, overlooked markets, and shipping software from idea to MVP.",
  alternates: {
    canonical: "/blogs",
  },
};

export default function BlogsPage() {
  const posts = getPublishedBlogs();

  return (
    <div className="min-h-screen bg-gradient-to-tl from-black via-zinc-600/20 to-black text-slate-300">
      <Header activeSection="blogs" />
      <main className="max-w-3xl mx-auto px-6 md:px-12 py-16 lg:py-24">
        {/* <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-teal-300 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Home
        </Link> */}
        <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
          Blogs
        </h1>
        <p className="mt-4 max-w-2xl text-slate-400 leading-relaxed">
          Notes on building, overlooked markets, and shipping software from idea to MVP.
        </p>
        <div className="mt-16">
          <BlogList posts={posts} />
        </div>
      </main>
    </div>
  );
}
