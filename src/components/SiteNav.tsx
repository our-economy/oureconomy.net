import Link from "next/link";
import { en } from "@/content/en";
import { ideasText } from "@/content/en/ideas";
import { blogText } from "@/content/en/blog";

export const container = "mx-auto w-full max-w-3xl px-4 sm:px-6";

export function SiteNav() {
  return (
    <>
    {/* Lets keyboard and screen reader users jump past the menu. Hidden
        until it receives focus. Every page's <main> carries id="main". */}
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-3 focus:font-semibold focus:text-accent-ink"
    >
      {en.skipToContent}
    </a>
    <header className="border-b border-rule">
      <nav
        aria-label="Site"
        className={`${container} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4`}
      >
        <Link href="/" className="text-lg font-semibold text-accent">
          {en.hero.name}
        </Link>
        <ul className="flex gap-5 text-base">
          <li>
            <Link href="/" className="underline-offset-4 hover:underline">
              {ideasText.nav.home}
            </Link>
          </li>
          <li>
            <Link href="/ideas" className="underline-offset-4 hover:underline">
              {ideasText.nav.ideas}
            </Link>
          </li>
          <li>
            <Link href="/blog" className="underline-offset-4 hover:underline">
              {blogText.nav}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
    </>
  );
}
