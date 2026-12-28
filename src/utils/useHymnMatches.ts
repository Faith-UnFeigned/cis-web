import { useEffect, useMemo } from "react";

import { fold } from "./fold";
import type { HymnSearchResult, HymnSummary } from "./types";
import { useHymnSearch } from "./useHymnSearch";

/** Searches every hymnal, not just one. */
export const ALL_HYMNALS = null;

/** 0 for the closest match to the number, and 2 for the loosest. */
function rankNumber({ number }: HymnSummary, query: string) {
  const digits = String(number);
  return digits === query ? 0 : digits.startsWith(query) ? 1 : 2;
}

/** 0 for the closest match to the title, and 3 for the loosest. */
function rankTitle({ title }: HymnSummary, query: string) {
  const text = fold(title);
  if (text === query) return 0;
  if (text.startsWith(query)) return 1;
  return text.includes(` ${query}`) ? 2 : 3;
}

function sortByRank<T>(hymns: T[], getRank: (hymn: T) => number): T[] {
  return hymns
    .map((hymn) => ({ hymn, rank: getRank(hymn) }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ hymn }) => hymn);
}

/**
 * Hymns whose title or number contains the text. An exact number comes first.
 * Titles keep the order of the list, unless `closestFirst`.
 */
function findByTitleOrNumber<T extends HymnSummary>(hymns: T[], text: string, closestFirst: boolean): T[] {
  const query = fold(text.trim());
  const matches = hymns.filter(({ title, number }) => fold(title).includes(query) || String(number).includes(query));

  if (/^\d+$/.test(query)) return sortByRank(matches, (hymn) => rankNumber(hymn, query));
  return closestFirst ? sortByRank(matches, (hymn) => rankTitle(hymn, query)) : matches;
}

/**
 * Finds hymns by number, title or lyrics. Titles and numbers match at once,
 * from the list already loaded; lyrics come from the API and follow. With
 * `ALL_HYMNALS`, each hymn in the list needs its `catalog`.
 */
export function useHymnMatches<T extends HymnSummary & { catalog?: string }>(
  hymnalKey: string | typeof ALL_HYMNALS,
  hymns: T[],
  text: string,
) {
  const search = useHymnSearch(hymnalKey, text);
  const { status, hasMore, loadMore } = search;
  const isGlobal = hymnalKey === ALL_HYMNALS;

  const titleMatches = useMemo(() => findByTitleOrNumber(hymns, text, isGlobal), [hymns, text, isGlobal]);
  const lyricsMatches: HymnSearchResult[] = useMemo(() => {
    const getId = ({ catalog, number }: { catalog?: string; number: number }) => `${catalog ?? hymnalKey}/${number}`;
    const listed = new Set(titleMatches.map(getId));
    return search.results.filter((hymn) => !listed.has(getId(hymn)));
  }, [search.results, titleMatches, hymnalKey]);

  // A page may only have hymns which are already listed by title. Across all
  // hymnals that can go on for many pages, so there the caller decides.
  useEffect(() => {
    if (!isGlobal && status === "done" && hasMore && lyricsMatches.length === 0) {
      loadMore();
    }
  }, [isGlobal, status, hasMore, lyricsMatches.length, loadMore]);

  const isEmpty =
    titleMatches.length === 0 &&
    lyricsMatches.length === 0 &&
    (status === "idle" || (status === "done" && !hasMore));

  return { titleMatches, lyricsMatches, status, hasMore, loadMore, isEmpty };
}
