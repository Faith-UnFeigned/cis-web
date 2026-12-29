import { DEFAULT_REFRAIN_LABEL } from "../data/hymnalsConfig";
import type { Hymn, HymnalConfig } from "./types";

/** Another hymn under the same number, such as 84a after 84. */
export interface SubHymn {
  number: string;
  title: string;
}

export interface HymnPart {
  /** "Verse 2", or the hymnal's own word for chorus. Null if a verse has no number. */
  label: string | null;
  isRefrain: boolean;
  verseNumber?: number;
  lines: string[];
  /** Set on every part after a heading. Parts of the same one share the object. */
  subHymn?: SubHymn;
}

/** The verses and choruses of a hymn, in singing order. A heading is not a part of its own. */
export function getHymnParts(hymn: Hymn, hymnal: HymnalConfig | undefined): HymnPart[] {
  const refrainLabel = getRefrainLabel(hymnal);
  const parts: HymnPart[] = [];
  let subHymn: SubHymn | undefined;
  for (const { type, index, number, lines } of hymn.lyrics) {
    if (type === "heading") {
      subHymn = { number: number ?? "", title: lines.join(" ") };
    } else if (type === "refrain") {
      parts.push({ isRefrain: true, lines, label: refrainLabel, subHymn });
    } else if (index) {
      parts.push({ isRefrain: false, lines, label: `Verse ${index}`, verseNumber: index, subHymn });
    } else {
      parts.push({ isRefrain: false, lines, label: null, subHymn });
    }
  }
  return parts;
}

/** The label where a part is shown on its own, such as "84a · Verse 1". */
export const getStageLabel = ({ label, subHymn }: HymnPart) =>
  [subHymn?.number, label].filter(Boolean).join(" · ") || null;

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
