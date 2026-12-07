import { readFile } from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";
import { posts, type Post } from "@/content/en/blog";

const contentDir = path.join(process.cwd(), "src", "content", "en", "blog");

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

// Read at build time only: the site is a static export.
// The Markdown is our own, reviewed through pull requests, so raw HTML in it
// is trusted.
export async function getPostHtml(slug: string): Promise<string> {
  const source = await readFile(path.join(contentDir, `${slug}.md`), "utf8");
  return marked.parse(source, { async: false });
}

export function postSourcePath(slug: string): string {
  return `src/content/en/blog/${slug}.md`;
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
