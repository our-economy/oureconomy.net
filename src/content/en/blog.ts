// The blog: dated posts, newest first.
// Metadata lives here (typed). Each post's text lives in blog/<slug>.md,
// so anyone can suggest a change on GitHub without touching code.
// Content in this file and in blog/*.md is licensed CC BY-SA 4.0.

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO date, YYYY-MM-DD
};

// Newest first.
export const posts: Post[] = [
  {
    slug: "stop-complaining-about-capitalism",
    title: "Stop complaining about capitalism",
    summary:
      "Not because you're wrong to be frustrated. Because you deserve more than a complaint.",
    date: "2026-12-07",
  },
];

export const blogText = {
  meta: {
    title: "Blog | Our Economy",
    description:
      "Posts from Our Economy: opinions, updates and what we learn as we build.",
  },
  nav: "Blog",
  index: {
    heading: "Blog",
    intro: "Opinions, updates and what we learn as we build.",
  },
  comments: {
    heading: "What do you think?",
    intro:
      "Agree, disagree, or have a story to share? Leave a comment. You don't need an account, just a name.",
  },
  back: "All posts",
};
