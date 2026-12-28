import { useEffect } from "react";

import type { PageMeta } from "../data/pageMeta";

const SITE_URL = import.meta.env.VITE_SITE_URL ?? window.location.origin;

function setHeadTag(tagName: "meta" | "link", key: string, name: string, value: { content?: string; href?: string }) {
  let tag = document.head.querySelector(`${tagName}[${key}="${name}"]`);
  if (!tag) {
    tag = document.createElement(tagName);
    tag.setAttribute(key, name);
    document.head.append(tag);
  }
  for (const [attribute, text] of Object.entries(value)) tag.setAttribute(attribute, text);
}

/**
 * Keeps the title, description and canonical address right as people move
 * between pages. Safari shares the canonical address, so an old one would
 * share the wrong hymn. Does nothing while `meta` is undefined.
 *
 * Link previews don't run this. They read the HTML from `prerender/`.
 */
export function usePageMeta(meta: PageMeta | undefined) {
  const { path, title, description } = meta ?? {};

  useEffect(() => {
    if (!path || !title || !description) return;
    document.title = title;
    setHeadTag("meta", "name", "description", { content: description });
    setHeadTag("link", "rel", "canonical", { href: SITE_URL + path });
  }, [path, title, description]);
}

/** For an address with nothing on it: keeps it out of search results. Does nothing without a title. */
export function useMissingPageMeta(title: string | undefined) {
  useEffect(() => {
    if (!title) return;
    document.title = title;
    document.head.querySelector('link[rel="canonical"]')?.remove();
    setHeadTag("meta", "name", "robots", { content: "noindex" });
    return () => document.head.querySelector('meta[name="robots"]')?.remove();
  }, [title]);
}
