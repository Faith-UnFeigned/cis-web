import { useCallback, useEffect, useRef, useState } from "react";
import { useDebouncedValue } from "@mantine/hooks";
import { searchHymns } from "../api/contentApi";
import type { HymnSearchResult } from "./types";

type SearchState = {
  query: string;
  status: "idle" | "loading" | "done" | "failed";
  results: HymnSearchResult[];
  nextOffset: number | null;
};

const IDLE: SearchState = { query: "", status: "idle", results: [], nextOffset: null };

const isSearchable = (query: string) => query.length >= 2 && /\p{L}/u.test(query);

/** Searches lyrics with the API, in one hymnal or, with `null`, in all of them. */
export function useHymnSearch(hymnalKey: string | null, text: string) {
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
        console.error("Could not search the lyrics:", error);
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

  const loadMore = useCallback(() => {
    if (state.nextOffset !== null) loadPage(state.nextOffset);
  }, [loadPage, state.nextOffset]);

  // Hide results of the previous text while the user is typing.
  const { status, results, nextOffset }: SearchState =
    state.query === trimmedText
      ? state
      : { ...IDLE, status: isSearchable(trimmedText) ? "loading" : "idle" };

  return { status, results, hasMore: nextOffset !== null, loadMore };
}
