import type { PageMeta } from "./pageMeta";

export const POST_TOPICS = ["News", "How to", "Stories"] as const;
export type PostTopic = (typeof POST_TOPICS)[number];

export interface Post {
  /** In the post's address, so don't change it once it's live. */
  slug: string;
  topic: PostTopic;
  /** The post appears on this day, by the visitor's clock. */
  date: `${number}-${number}-${number}`;
  readingMinutes: number;
  title: string;
  summary: string;
}

/**
 * Every blog post, in any order. The text of each one is in
 * `src/Pages/Blog/posts`. See "Writing a blog post" in docs/STYLE_GUIDE.md.
 */
const POSTS: Post[] = [
  {
    slug: "new-christinsong-app",
    topic: "News",
    date: "2027-01-28",
    readingMinutes: 1,
    title: "Meet the new christinsong.app",
    summary: "Search every hymnal at once, sing from a full screen, and share a single hymn with a link.",
  },
  {
    slug: "change-hymnal-language",
    topic: "How to",
    date: "2027-01-21",
    readingMinutes: 1,
    title: "How to change your hymnal language",
    summary: "All 27 hymnals are one tap away, at the top of the screen.",
  },
  {
    slug: "where-is-the-edit-button",
    topic: "How to",
    date: "2027-01-18",
    readingMinutes: 1,
    title: "Where did the edit button go?",
    summary: "Each correction now reaches everyone. Here is how to report one.",
  },
  {
    slug: "from-shona-and-ndebele",
    topic: "Stories",
    date: "2027-01-15",
    readingMinutes: 4,
    title: "From Shona and Ndebele to 27 hymnals",
    summary: "It started with a question after church, one Wednesday evening in Cape Town.",
  },
];

/** Today as `2027-01-15`, by the local clock. */
export function getToday(now = new Date()): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** Posts up to `today`, newest first. Pass `null` for all of them. */
export function getPosts(today: string | null, posts = POSTS): Post[] {
  return posts
    .filter(({ date }) => today === null || date <= today)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const getPostUrl = (slug: string) => `/blog/${slug}`;

export function getPostMeta(post: Post): PageMeta {
  return { path: getPostUrl(post.slug), title: `${post.title} | Christ in Song`, description: post.summary };
}

/** `2027-01-15` as "January 15, 2027", the same in every time zone. */
export function formatPostDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
}
