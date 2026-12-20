import { useCallback, useEffect, useState } from "react";
import { getJson } from "../api/contentApi";

const REFRESH_INTERVAL_MS = 10 * 60 * 1000;
const FRESH_FOR_MS = 60 * 1000; // The API's max-age

const cache = new Map<string, { data: unknown; fetchedAt: number }>();

const isFresh = (path: string) => Date.now() - (cache.get(path)?.fetchedAt ?? 0) < FRESH_FOR_MS;

/**
 * Loads a Content API resource and refreshes it while the tab stays open.
 * A failed refresh keeps the data already loaded, so `error` is only set when
 * there is nothing to show. `parse` must be a stable function.
 */
export function useApiResource<T>(path: string | null, parse: (json: unknown) => T) {
  const [result, setResult] = useState<{ path: string; data: T | null; error: unknown } | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!path) return;
    let controller: AbortController | null = null;

    const load = async () => {
      controller?.abort();
      const current = new AbortController();
      controller = current;

      try {
        const data = parse(await getJson(path, current.signal));
        if (current.signal.aborted) return;
        cache.set(path, { data, fetchedAt: Date.now() });
        setResult({ path, data, error: null });
      } catch (error) {
        if (current.signal.aborted) return;
        console.error(`Could not load ${path}:`, error);
        setResult((previous) => ({ path, data: previous?.path === path ? previous.data : null, error }));
      }
    };

    const refresh = () => {
      if (document.visibilityState === "visible" && !isFresh(path)) load();
    };

    if (!isFresh(path)) load();

    const intervalId = window.setInterval(refresh, REFRESH_INTERVAL_MS);
    document.addEventListener("visibilitychange", refresh);

    return () => {
      controller?.abort();
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [path, parse, attempt]);

  const reload = useCallback(() => {
    setResult(null);
    setAttempt((value) => value + 1);
  }, []);

  const current = path !== null && result?.path === path ? result : null;
  const cached = path !== null ? (cache.get(path)?.data as T | undefined) : undefined;
  const data = current?.data ?? cached ?? null;

  return { data, error: data === null ? (current?.error ?? null) : null, reload };
}
