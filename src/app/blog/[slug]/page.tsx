import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteNav, container } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { Comments } from "@/components/Comments";
import { links } from "@/content/en";
import { ideasText } from "@/content/en/ideas";
import { posts, blogText as t } from "@/content/en/blog";
import { formatDate, getPost, getPostHtml, postSourcePath } from "@/lib/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: `${post.title} | Our Economy`,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      title: post.title,
      description: post.summary,
      url: `/blog/${post.slug}/`,
      siteName: "Our Economy",
      type: "article",
      publishedTime: post.date,
      // A page's openGraph replaces the layout's, so repeat the shared image.
      images: [{ url: "/og.png", width: 1200, height: 630, alt: post.title }],
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const html = await getPostHtml(slug);
  const editUrl = `${links.repo}/edit/main/${postSourcePath(slug)}`;
  // Comments and "other ways to join in" share the Ideas pages' wording.
  const shared = ideasText;

  return (
    <>
      <SiteNav />
      <main id="main" className={`${container} py-12 sm:py-16`}>
        <p>
          <Link href="/blog" className="text-accent underline underline-offset-4">
            <span aria-hidden="true">←</span> {t.back}
          </Link>
        </p>
        <article className="mt-6">
          <header>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-balance">
              {post.title}
            </h1>
            <p className="mt-4 text-xl leading-snug text-muted text-pretty">
              {post.summary}
            </p>
            <p className="mt-4 text-sm text-muted">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </p>
          </header>
          <div className="prose-page mt-8" dangerouslySetInnerHTML={{ __html: html }} />
        </article>

        <section aria-labelledby="comments" className="mt-12">
          <h2 id="comments" className="text-2xl font-bold tracking-tight">
            {t.comments.heading}
          </h2>
          <p className="mt-2 leading-relaxed">{t.comments.intro}</p>
          <p className="mt-2 text-sm text-muted">{shared.comments.privacy}</p>
          <div className="mt-6">
            <Comments
              key={post.slug}
              pageId={`blog/${post.slug}`}
              pageTitle={post.title}
              pageUrl={`https://oureconomy.net/blog/${post.slug}/`}
            />
          </div>
        </section>

        <aside
          aria-labelledby="discuss"
          className="mt-12 rounded-xl border border-rule bg-paper-2 p-6"
        >
          <h2 id="discuss" className="text-xl font-bold">
            {shared.discuss.heading}
          </h2>
          <p className="mt-2 leading-relaxed">{shared.discuss.body}</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={links.discord}
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-5 font-semibold text-accent-ink hover:opacity-90"
            >
              {shared.discuss.discordCta}
            </a>
            <a
              href={editUrl}
              className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-accent px-5 font-semibold text-accent hover:bg-paper"
            >
              {shared.discuss.editCta}
            </a>
          </div>
          <p className="mt-3 text-sm text-muted">{shared.discuss.discordHint}</p>
        </aside>
      </main>
      <SiteFooter />
    </>
  );
}
