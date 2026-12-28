import { useEffect, useMemo, useState } from "react";

import { catalogIndexPath, getJson, parseHymnIndex } from "../api/contentApi";
import { useHymnalsConfig } from "../Context/HymnalsConfig";
import { sortHymnals } from "./hymnals";
import type { HymnSummary } from "./types";

export type CatalogHymn = HymnSummary & { catalog: string };

// Kept between visits to the page. Titles hardly ever change.
const loadedHymns = new Map<string, CatalogHymn[]>();

/**
 * The number and title of every hymn in every hymnal, about 180 KB in all.
 * Nothing loads until `enabled`. Hymnals appear as they arrive, and one that
 * fails is tried again the next time this is enabled.
 */
export function useAllHymns(enabled: boolean) {
  const { hymnals, status: hymnalsStatus } = useHymnalsConfig();
  const [version, setVersion] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "failed">("idle");
  const keys = useMemo(() => sortHymnals(hymnals).map(({ key }) => key), [hymnals]);

  useEffect(() => {
    if (!enabled || keys.length === 0) return;
    const controller = new AbortController();

    const load = async (key: string) => {
      const hymns = parseHymnIndex(await getJson(catalogIndexPath(key), controller.signal));
      loadedHymns.set(
        key,
        hymns.map((hymn) => ({ ...hymn, catalog: key })),
      );
      if (!controller.signal.aborted) setVersion((value) => value + 1);
    };

    setStatus("loading");
    Promise.allSettled(keys.filter((key) => !loadedHymns.has(key)).map(load)).then((outcomes) => {
      if (controller.signal.aborted) return;
      const hasFailed = outcomes.some(({ status }) => status === "rejected");
      if (hasFailed) console.error("Some hymnals could not be loaded for the search");
      setStatus(hasFailed ? "failed" : "done");
    });
    return () => controller.abort();
  }, [enabled, keys]);

  const hymns = useMemo(
    () => keys.flatMap((key) => loadedHymns.get(key) ?? []),
    // `version` changes when `loadedHymns` does.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [keys, version],
  );

  return { hymns, status: keys.length === 0 && hymnalsStatus === "failed" ? ("failed" as const) : status };
}
