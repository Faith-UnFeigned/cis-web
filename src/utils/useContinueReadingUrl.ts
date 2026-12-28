import { useLocalStorage } from "@mantine/hooks";
import { useHymnalsConfig } from "../Context/HymnalsConfig";
import {
  DEFAULT_HYMNAL_KEY,
  getSongUrl,
  LAST_OPENED_HYMNAL_STORAGE_KEY,
  PREFERRED_HYMNAL_STORAGE_KEY,
} from "../data/hymnalsConfig";

/** Where "Open hymnal" goes: the last hymn opened, or the first of the default hymnal. */
export function useContinueReadingUrl(): string {
  const [lastOpenedHymnal] = useLocalStorage<string>({ key: LAST_OPENED_HYMNAL_STORAGE_KEY, defaultValue: "" });
  // For people who last visited before `lastOpenedHymnal` was saved.
  const [preferredHymnal] = useLocalStorage<string>({ key: PREFERRED_HYMNAL_STORAGE_KEY, defaultValue: "" });
  const [lastOpenedHymn] = useLocalStorage<number>({ key: "lastOpenedHymn", defaultValue: 1 });
  const { findHymnal } = useHymnalsConfig();
  const hymnal = findHymnal(lastOpenedHymnal) ?? findHymnal(preferredHymnal);

  return hymnal ? getSongUrl(hymnal.key, lastOpenedHymn) : getSongUrl(DEFAULT_HYMNAL_KEY, 1);
}
