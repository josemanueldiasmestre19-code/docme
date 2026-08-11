import Link from "next/link";
import type { Metadata } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on fundraising, operations, and documents from the DocForge team.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <div className="container-app section-y">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-3xl font-medium text-foreground sm:text-4xl">Blog</h1>
        <p className="mt-2 text-muted-foreground">
          Practical notes on fundraising, operations, and the documents that hold a business
          together.
        </p>

        <div className="mt-10 flex flex-col gap-8">
          {blogPosts.map((post) => (
            <article key={post.slug} className="border-t border-border pt-8 first:border-t-0 first:pt-0">
              <Link href={`/blog/${post.slug}`} className="group">
                <h2 className="font-heading text-xl font-medium text-foreground group-hover:text-brand-accent">
                  {post.title}
                </h2>
              </Link>
              <p className="mt-2 text-sm text-muted-foreground">{post.excerpt}</p>
              <p className="mt-3 text-xs text-muted-foreground">
                {formatDate(post.publishedAt)} · {post.readingTime}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
