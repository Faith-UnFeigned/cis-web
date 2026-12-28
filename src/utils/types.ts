export interface HymnalConfig {
  key: string;
  title: string;
  language: string;
  count: number;
  refrainLabel?: string;
}

export interface HymnLyricBlock {
  type: "verse" | "refrain";
  index?: number;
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
