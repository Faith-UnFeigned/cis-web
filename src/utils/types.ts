export interface HymnalConfig {
  key: string;
  title: string;
  language: string;
  /** Number of hymns in the hymnal. */
  count: number;
  refrainLabel?: string;
}

export interface HymnLyricBlock {
  type: "verse" | "refrain";
  index?: number;
  lines: string[];
}

/** An entry of a hymnal's index. */
export interface HymnSummary {
  number: number;
  title: string;
  index?: string;
}

export interface Hymn extends HymnSummary {
  lyrics: HymnLyricBlock[];
}

export interface HymnSearchResult extends HymnSummary {
  /** The lyric line that matched best. */
  excerpt?: string;
}

export interface HymnSearchPage {
  /** Total matches, across all pages. */
  count: number;
  hymns: HymnSearchResult[];
}
