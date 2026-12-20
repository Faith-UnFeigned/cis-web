import { useCallback, useEffect, useRef, useState } from "react";
import { useDebouncedValue } from "@mantine/hooks";
import { searchHymns } from "../api/contentApi";
import type { HymnSearchResult } from "./types";

type SearchState = {
  /** The text these results are for. */
  query: string;
  status: "idle" | "loading" | "done" | "failed";
  results: HymnSearchResult[];
  /** Where the next page starts, or null when there are no more results. */
  nextOffset: number | null;
};

const IDLE: SearchState = { query: "", status: "idle", results: [], nextOffset: null };

// Numbers are matched against the loaded index, so only words need the API.
const isSearchable = (query: string) => query.length >= 2 && /\p{L}/u.test(query);

/** Searches the titles and lyrics of a hymnal through the Content API, page by page. */
export function useHymnSearch(hymnalKey: string, text: string) {
  const trimmedText = text.trim();
  const [query] = useDebouncedValue(trimmedText, 300);
  const [state, setState] = useState<SearchState>(IDLE);
  const controllerRef = useRef<AbortController | null>(null);

  const loadPage = useCallback(
    async (offset: number) => {
      controllerRef.current?.abort();
      const controller = new AbortController();
      controllerRef.current = controller;
      setState((previous) => ({ ...previous, status: "loading" }));

      try {
        const page = await searchHymns(hymnalKey, query, offset, controller.signal);
        if (controller.signal.aborted) return;
        const end = offset + page.hymns.length;
        setState((previous) => ({
          query,
          status: "done",
          results: offset === 0 ? page.hymns : [...previous.results, ...page.hymns],
          nextOffset: page.hymns.length > 0 && end < page.count ? end : null,
        }));
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("Could not search the hymnal:", error);
        setState((previous) => ({ ...previous, status: "failed", nextOffset: offset }));
      }
    },
    [hymnalKey, query],
  );

  useEffect(() => {
    setState({ ...IDLE, query });
    if (isSearchable(query)) loadPage(0);
    return () => controllerRef.current?.abort();
  }, [query, loadPage]);

  /** Load the next page, or retry the one that failed. */
  const loadMore = useCallback(() => {
    if (state.nextOffset !== null) loadPage(state.nextOffset);
  }, [loadPage, state.nextOffset]);

  // While the user is typing, earlier results don't belong to the text anymore.
  const { status, results, nextOffset }: SearchState =
    state.query === trimmedText
      ? state
      : { ...IDLE, status: isSearchable(trimmedText) ? "loading" : "idle" };

  return { status, results, hasMore: nextOffset !== null, loadMore };
}
