import { useCallback, useEffect, useState } from "react";
import { getJson } from "../api/contentApi";

const REFRESH_INTERVAL_MS = 10 * 60 * 1000;
/** Matches the API's `max-age`: younger data isn't worth requesting again. */
const FRESH_FOR_MS = 60 * 1000;

type Parser<T> = (json: unknown) => T;

// Resources loaded during this visit, so revisiting a hymn or hymnal is instant.
const cache = new Map<string, { data: unknown; fetchedAt: number }>();
const inFlight = new Map<string, Promise<unknown>>();

const isFresh = (path: string) => Date.now() - (cache.get(path)?.fetchedAt ?? 0) < FRESH_FOR_MS;

function fetchResource<T>(path: string, parse: Parser<T>): Promise<T> {
  const pending = inFlight.get(path);
  if (pending) return pending as Promise<T>;

  const request = getJson(path)
    .then((json) => {
      const data = parse(json);
      cache.set(path, { data, fetchedAt: Date.now() });
      return data;
    })
    .finally(() => inFlight.delete(path));
  inFlight.set(path, request);
  return request;
}

/** Loads a resource ahead of time. Failures are ignored; it's loaded again when needed. */
export function prefetchResource<T>(path: string, parse: Parser<T>) {
  if (!cache.has(path)) fetchResource(path, parse).catch(() => undefined);
}

/**
 * Loads a resource from the Content API and keeps it fresh: it's refetched
 * silently when the tab becomes visible again and periodically while it stays
 * visible, so content changes show up without a manual reload.
 *
 * `data` always belongs to the given `path`. `error` is only set when there is
 * no data to show; a failed background refresh keeps the data already loaded.
 *
 * Pass `null` as `path` to load nothing. `parse` must be a stable function.
 */
export function useApiResource<T>(path: string | null, parse: Parser<T>) {
  const [result, setResult] = useState<{ path: string; data: T | null; error: unknown } | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!path) return;
    let active = true;

    const load = async () => {
      try {
        const data = await fetchResource(path, parse);
        if (active) setResult({ path, data, error: null });
      } catch (error) {
        if (!active) return;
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
      active = false;
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [path, parse, attempt]);

  /** Retry loading after a failure. */
  const reload = useCallback(() => {
    setResult(null);
    setAttempt((value) => value + 1);
  }, []);

  const current = path !== null && result?.path === path ? result : null;
  const cached = path !== null ? (cache.get(path)?.data as T | undefined) : undefined;
  const data = current?.data ?? cached ?? null;

  return { data, error: data === null ? (current?.error ?? null) : null, reload };
}
