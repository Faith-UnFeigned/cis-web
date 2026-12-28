import { useLocalStorage } from "@mantine/hooks";
import { useHymnalsConfig } from "../Context/HymnalsConfig";
import { DEFAULT_HYMNAL_KEY, getSongUrl, PREFERRED_HYMNAL_STORAGE_KEY } from "../data/hymnalsConfig";

/** Where "Open hymnal" goes: the last hymn read, or the first of the default hymnal. */
export function useContinueReadingUrl(): string {
  const [preferredHymnal] = useLocalStorage<string>({
    key: PREFERRED_HYMNAL_STORAGE_KEY,
    defaultValue: "",
  });
  const [lastOpenedHymn] = useLocalStorage<number>({ key: "lastOpenedHymn", defaultValue: 1 });
  const savedHymnal = useHymnalsConfig().findHymnal(preferredHymnal);

  return savedHymnal ? getSongUrl(savedHymnal.key, lastOpenedHymn) : getSongUrl(DEFAULT_HYMNAL_KEY, 1);
}
