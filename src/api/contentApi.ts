import type {
  Hymn,
  HymnalConfig,
  HymnLyricBlock,
  HymnSearchPage,
  HymnSearchResult,
  HymnSummary,
} from "../utils/types";

// https://faith-unfeigned.github.io/cis-content-api/
export const CONTENT_API_BASE_URL = "https://api.christinsong.app";

const REQUEST_TIMEOUT_MS = 30 * 1000;
const MAX_SEARCH_WORDS = 20;

export class ContentApiError extends Error {
  constructor(
    path: string,
    readonly status: number,
  ) {
    super(`Request to ${path} failed with HTTP ${status}`);
    this.name = "ContentApiError";
  }
}

export const isNotFoundError = (error: unknown) =>
  error instanceof ContentApiError && error.status === 404;

export async function getJson(path: string, signal?: AbortSignal): Promise<unknown> {
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (signal?.aborted) abort();
  signal?.addEventListener("abort", abort);
  const timeoutId = window.setTimeout(abort, REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${CONTENT_API_BASE_URL}${path}`, { signal: controller.signal });
    if (!response.ok) throw new ContentApiError(path, response.status);
    return await response.json();
  } finally {
    window.clearTimeout(timeoutId);
    signal?.removeEventListener("abort", abort);
  }
}

export const catalogIndexPath = (catalogKey: string) => `/${encodeURIComponent(catalogKey)}/index.json`;

export const hymnContentPath = (catalogKey: string, number: number) =>
  `/${encodeURIComponent(catalogKey)}/${number}/content.json`;

type ApiCatalog = {
  key: string;
  title: string;
  language: string;
  count: number;
  refrain_label?: string;
};

const isApiCatalog = (value: unknown): value is ApiCatalog => {
  const entry = value as Partial<ApiCatalog> | null;
  return (
    typeof entry?.key === "string" &&
    entry.key !== "" &&
    typeof entry.title === "string" &&
    typeof entry.language === "string" &&
    typeof entry.count === "number" &&
    (entry.refrain_label === undefined || typeof entry.refrain_label === "string")
  );
};

export async function fetchHymnals(signal?: AbortSignal): Promise<HymnalConfig[]> {
  const json = await getJson("/index.json", signal);
  const catalogs = Array.isArray(json) ? json.filter(isApiCatalog) : [];
  if (catalogs.length === 0) throw new Error("The catalog list is empty or malformed");

  return catalogs.map(({ key, title, language, count, refrain_label }) => ({
    key,
    title,
    language,
    count,
    ...(refrain_label ? { refrainLabel: refrain_label } : {}),
  }));
}

const isHymnSummary = (value: unknown): value is HymnSummary => {
  const entry = value as Partial<HymnSummary> | null;
  return Number.isInteger(entry?.number) && typeof entry?.title === "string";
};

export function parseHymnIndex(json: unknown): HymnSummary[] {
  if (!Array.isArray(json)) throw new Error("The hymn index is malformed");
  return json.filter(isHymnSummary).sort((a, b) => a.number - b.number);
}

const isLyricBlock = (value: unknown): value is HymnLyricBlock =>
  Array.isArray((value as Partial<HymnLyricBlock> | null)?.lines);

export function parseHymn(json: unknown): Hymn {
  const hymn = json as Hymn;
  if (!isHymnSummary(json) || !Array.isArray(hymn.lyrics)) {
    throw new Error("The hymn content is malformed");
  }
  return { ...hymn, lyrics: hymn.lyrics.filter(isLyricBlock) };
}

/** The API rejects searches with too many distinct words, e.g. a pasted verse. */
function limitSearchWords(query: string) {
  const words = new Set(query.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu));
  return words.size > MAX_SEARCH_WORDS ? [...words].slice(0, MAX_SEARCH_WORDS).join(" ") : query;
}

/** Searches one hymnal or, without a key, all of them. */
export async function searchHymns(
  catalogKey: string | null,
  query: string,
  offset: number,
  signal?: AbortSignal,
): Promise<HymnSearchPage> {
  const params = new URLSearchParams({
    q: limitSearchWords(query),
    offset: String(offset),
    ...(catalogKey ? { catalog: catalogKey } : {}),
  });
  const json = (await getJson(`/search?${params}`, signal)) as Partial<HymnSearchPage> | null;
  if (!Array.isArray(json?.hymns) || typeof json.count !== "number") {
    throw new Error("The search response is malformed");
  }
  return { count: json.count, hymns: json.hymns.filter(isHymnSummary) as HymnSearchResult[] };
}
