import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BlogList } from "@/components/blog-list";
import { getPublishedBlogs } from "@/utils/blog";

const HOME_LIMIT = 3;

export function Blogs() {
  const posts = getPublishedBlogs();
  const preview = posts.slice(0, HOME_LIMIT);

  return (
    <section id="blogs" className="mb-20 scroll-mt-28 md:mb-24 lg:mb-28 lg:scroll-mt-24">
      <div className="sticky top-16 z-20 -mx-6 mb-6 w-screen bg-slate-900/75 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          Blogs
        </h2>
      </div>
      <BlogList posts={preview} />
      {posts.length > 0 && (
        <div className="mt-8 sm:grid sm:grid-cols-8 sm:gap-8">
          <div className="hidden sm:block sm:col-span-2" />
          <div className="sm:col-span-6">
            <Link
              href="/blogs"
              className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
            >
              <span>
                View all blogs{" "}
                <ArrowRight className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px" />
              </span>
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
