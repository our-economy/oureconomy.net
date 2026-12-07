import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav, container } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { posts, blogText as t } from "@/content/en/blog";
import { formatDate } from "@/lib/blog";

export const metadata: Metadata = {
  title: t.meta.title,
  description: t.meta.description,
  alternates: { canonical: "/blog/" },
};

export default function BlogIndex() {
  return (
    <>
      <SiteNav />
      <main id="main" className={`${container} py-12 sm:py-16`}>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-balance">
          {t.index.heading}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-pretty">{t.index.intro}</p>

        <ul className="mt-10 grid gap-4">
          {posts.map((post) => (
            <li
              key={post.slug}
              className="relative rounded-xl border border-rule bg-paper p-5 transition-colors hover:bg-paper-2"
            >
              {/* Only the title is the link; its ::after stretches over the
                  card to keep the whole card clickable. */}
              <p className="text-sm text-muted">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </p>
              <h2 className="mt-1">
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xl font-semibold text-accent after:absolute after:inset-0 after:rounded-xl"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-1 leading-relaxed text-muted">{post.summary}</p>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
