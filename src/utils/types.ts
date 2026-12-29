export interface HymnalConfig {
  key: string;
  title: string;
  language: string;
  count: number;
  refrainLabel?: string;
}

export interface HymnLyricBlock {
  /** A heading starts another hymn under the same number, such as 84a after 84. */
  type: "verse" | "refrain" | "heading";
  index?: number;
  /** Only headings have one, such as "84a". */
  number?: string;
  lines: string[];
}

export interface HymnSummary {
  number: number;
  title: string;
  index?: string;
}

export interface Hymn extends HymnSummary {
  lyrics: HymnLyricBlock[];
}

export interface HymnSearchResult extends HymnSummary {
  /** The key of its hymnal. */
  catalog?: string;
  excerpt?: string;
}

export interface HymnSearchPage {
  count: number;
  hymns: HymnSearchResult[];
}
