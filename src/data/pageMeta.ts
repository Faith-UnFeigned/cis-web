import { formatHymnTitle } from "../utils/formatHymnTitle";
import type { HymnalConfig } from "../utils/types";
import { getSongUrl } from "./hymnalsConfig";

export const SITE_NAME = "Christ in Song";

/** What browsers, search engines and link previews show about a page. */
export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

/** The text for each page that isn't a hymn. `heading` is in its link preview image. */
export const PAGES = {
  home: {
    path: "/",
    title: "Christ in Song on the Web",
    description:
      "Explore a collection of Seventh-day Adventist hymnals in many languages, for worship, devotion and congregational singing.",
    heading: "Sing together in spirit and truth.",
  },
  support: {
    path: "/support",
    title: "Support | Christ in Song on the Web",
    description: "Help keep Christ in Song free for everyone, with monthly or one-time support.",
    heading: "Support Christ in Song",
  },
  blog: {
    path: "/blog",
    title: "Blog | Christ in Song",
    description: "News, how-tos and stories from Christ in Song, the hymnal app in many languages.",
    heading: "News and stories behind the songs.",
  },
  privacyPolicy: {
    path: "/privacy-policy",
    title: "Privacy Policy | Christ in Song",
    description: "What information the Christ in Song website and apps handle, how it is used, and your choices.",
    heading: "Privacy Policy",
  },
  terms: {
    path: "/terms",
    title: "Terms & Conditions | Christ in Song",
    description: "The terms for using the Christ in Song website and apps.",
    heading: "Terms & Conditions",
  },
} satisfies Record<string, PageMeta & { heading: string }>;

const MAX_TITLE_LENGTH = 100;

/** The hymn's title as shown on its page. A few in the API have whole verses in them. */
export function getShortHymnTitle(title: string): string {
  const formatted = formatHymnTitle(title);
  if (formatted.length <= MAX_TITLE_LENGTH) return formatted;
  return `${formatted.slice(0, MAX_TITLE_LENGTH).replace(/\s+\S*$/, "")}…`;
}

export function getHymnMeta(hymnal: HymnalConfig, number: number, title: string): PageMeta {
  return {
    path: getSongUrl(hymnal.key, number),
    title: `${getShortHymnTitle(title)} | ${hymnal.title}`,
    description: `Hymn ${number} in ${hymnal.title} (${hymnal.language}). Read the lyrics, or present them full screen, on ${SITE_NAME}.`,
  };
}
