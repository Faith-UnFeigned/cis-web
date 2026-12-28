import type { HymnalConfig } from "../utils/types";

export const PREFERRED_HYMNAL_STORAGE_KEY = "preferredHymnal";

/** Used where the visitor hasn't picked a hymnal yet. */
export const DEFAULT_HYMNAL_KEY = "sdah";

/** Shown first on the home page. The rest follow by title. */
export const FEATURED_HYMNAL_KEYS = ["sdah", "english", "shona", "ndebele", "swahili", "chichewa"];

export const DEFAULT_REFRAIN_LABEL = "CHORUS";

/** Keys that were renamed, so saved preferences and old links keep working. */
const HYMNAL_KEY_ALIASES: Record<string, string> = {
  kikuyu: "gikuyu",
};

export const normalizeHymnalKey = (key: string) => {
  const lowerKey = key.toLowerCase();
  return HYMNAL_KEY_ALIASES[lowerKey] ?? lowerKey;
};

/** Guards data read from storage, which may come from an older app version. */
export const isHymnalConfig = (value: unknown): value is HymnalConfig => {
  const entry = value as Partial<HymnalConfig> | null;
  return (
    typeof entry?.key === "string" &&
    typeof entry.title === "string" &&
    typeof entry.language === "string" &&
    typeof entry.count === "number" &&
    (entry.refrainLabel === undefined || typeof entry.refrainLabel === "string")
  );
};

export const describeHymnal = (hymnal: HymnalConfig) => `${hymnal.language} · ${hymnal.count} hymns`;

export const getSongUrl = (hymnalKey: string, number: number | string) => `/songs/${hymnalKey}/${number}`;
