import { useState } from "react";

import { catalogIndexPath, hymnContentPath, parseHymn, parseHymnIndex } from "../../../api/contentApi";
import type { HymnSummary } from "../../../utils/types";
import { useApiResource } from "../../../utils/useApiResource";

const DAY_MS = 24 * 60 * 60 * 1000;
// A step this size jumps around the hymnal, instead of going through it in order.
const DAILY_STEP = 173;

/** Everyone sees the same hymn on the same calendar day. */
function pickForToday(hymns: HymnSummary[]): HymnSummary | undefined {
  const now = new Date();
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY_MS);
  return hymns[(day * DAILY_STEP) % hymns.length];
}

export function useHymnOfTheDay(hymnalKey: string) {
  const index = useApiResource(catalogIndexPath(hymnalKey), parseHymnIndex);
  const [pickedNumber, setPickedNumber] = useState<number | null>(null);

  // Keep the first pick, so that the hymn doesn't change at midnight mid-song.
  const number = pickedNumber ?? (index.data && pickForToday(index.data)?.number) ?? null;
  if (pickedNumber === null && number !== null) setPickedNumber(number);

  const hymn = useApiResource(number !== null ? hymnContentPath(hymnalKey, number) : null, parseHymn);

  return {
    hymn: hymn.data,
    failed: Boolean(index.error || hymn.error),
    retry: () => {
      if (index.error) index.reload();
      if (hymn.error) hymn.reload();
    },
  };
}
