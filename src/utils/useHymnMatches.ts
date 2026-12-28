import { useEffect, useMemo } from "react";

import { fold } from "./fold";
import type { HymnSearchResult, HymnSummary } from "./types";
import { useHymnSearch } from "./useHymnSearch";

/** Hymns whose title or number contains the text. An exact number comes first. */
function findByTitleOrNumber(hymns: HymnSummary[], text: string): HymnSummary[] {
  const query = fold(text.trim());
  const matches = hymns.filter(({ title, number }) => fold(title).includes(query) || String(number).includes(query));
  if (!/^\d+$/.test(query)) return matches;

  const rank = ({ number }: HymnSummary) => {
    const digits = String(number);
    return digits === query ? 0 : digits.startsWith(query) ? 1 : 2;
  };
  return matches.sort((a, b) => rank(a) - rank(b));
}

/**
 * Finds hymns by number, title or lyrics. Titles and numbers match at once,
 * from the list already loaded; lyrics come from the API and follow.
 */
export function useHymnMatches(hymnalKey: string, hymns: HymnSummary[], text: string) {
  const search = useHymnSearch(hymnalKey, text);
  const { status, hasMore, loadMore } = search;

  const titleMatches = useMemo(() => findByTitleOrNumber(hymns, text), [hymns, text]);
  const lyricsMatches: HymnSearchResult[] = useMemo(() => {
    const listed = new Set(titleMatches.map((hymn) => hymn.number));
    return search.results.filter((hymn) => !listed.has(hymn.number));
  }, [search.results, titleMatches]);

  // A page may only have hymns which are already listed by title.
  useEffect(() => {
    if (status === "done" && hasMore && lyricsMatches.length === 0) {
      loadMore();
    }
  }, [status, hasMore, lyricsMatches.length, loadMore]);

  const isEmpty =
    titleMatches.length === 0 &&
    lyricsMatches.length === 0 &&
    (status === "idle" || (status === "done" && !hasMore));

  return { titleMatches, lyricsMatches, status, hasMore, loadMore, isEmpty };
}
