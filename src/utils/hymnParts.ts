import { DEFAULT_REFRAIN_LABEL } from "../data/hymnalsConfig";
import type { Hymn, HymnalConfig } from "./types";

export interface HymnPart {
  /** "Verse 2", or the hymnal's own word for chorus. Null if a verse has no number. */
  label: string | null;
  isRefrain: boolean;
  verseNumber?: number;
  lines: string[];
}

/** The verses and choruses of a hymn, in singing order. */
export function getHymnParts(hymn: Hymn, hymnal: HymnalConfig | undefined): HymnPart[] {
  const refrainLabel = getRefrainLabel(hymnal);
  return hymn.lyrics.map(({ type, index, lines }) => {
    const isRefrain = type === "refrain";
    if (isRefrain) return { isRefrain, lines, label: refrainLabel };
    return index
      ? { isRefrain, lines, label: `Verse ${index}`, verseNumber: index }
      : { isRefrain, lines, label: null };
  });
}

/** Some hymnals store the label in capitals. */
export function getRefrainLabel(hymnal: HymnalConfig | undefined): string {
  const label = hymnal?.refrainLabel ?? DEFAULT_REFRAIN_LABEL;
  return label === label.toUpperCase() ? label.charAt(0) + label.slice(1).toLowerCase() : label;
}

/** How much room the lyrics need, to pick a text size that fits the stage. */
export function getTextFit(lines: string[]): "long" | "medium" | "short" {
  const longestLine = Math.max(0, ...lines.map((line) => line.length));
  if (lines.length > 6 || longestLine > 44) return "long";
  if (lines.length > 4 || longestLine > 36) return "medium";
  return "short";
}
