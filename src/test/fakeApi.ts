import { CONTENT_API_BASE_URL } from "../api/contentApi";
import type { Hymn, HymnLyricBlock, HymnSearchResult } from "../utils/types";

const verse = (index: number, ...lines: string[]): HymnLyricBlock => ({ type: "verse", index, lines });
const refrain = (...lines: string[]): HymnLyricBlock => ({ type: "refrain", lines });

const CATALOGS = [
  { key: "english", title: "Christ In Song", language: "English", count: 3 },
  { key: "sdah", title: "SDA Hymnal", language: "English", count: 2 },
  { key: "gikuyu", title: "Nyimbo cia Agendi", language: "Gikuyu", count: 1, refrain_label: "CORUS" },
];

/** Short lyrics made up for the tests. */
const HYMNS: Record<string, Hymn[]> = {
  english: [
    {
      number: 1,
      title: "Morning Song",
      lyrics: [
        verse(1, "First verse, line one", "First verse, line two"),
        refrain("Sing the chorus"),
        verse(2, "Second verse"),
      ],
    },
    {
      number: 12,
      title: "Evening Song",
      lyrics: [verse(1, "Evening verse")],
    },
    // Two hymns under one number, as in the real hymnal.
    {
      number: 84,
      title: "Main Hymn",
      lyrics: [
        verse(1, "Main verse"),
        { type: "heading", number: "84a", lines: ["Second Hymn"] },
        verse(1, "Second hymn, verse one"),
        verse(2, "Second hymn, verse two"),
      ],
    },
  ],
  sdah: [
    { number: 1, title: "Song of the Sea", lyrics: [verse(1, "Sea verse")] },
    { number: 2, title: "Hills", lyrics: [verse(1, "The lantern on the hills")] },
  ],
  gikuyu: [{ number: 1, title: "Rwimbo", lyrics: [verse(1, "Mutari wa mbere"), refrain("Inyui")] }],
};

function search(params: URLSearchParams) {
  const query = params.get("q")!.toLowerCase();
  const catalog = params.get("catalog");
  const found: HymnSearchResult[] = Object.entries(HYMNS)
    .filter(([key]) => !catalog || key === catalog)
    .flatMap(([key, hymns]) =>
      hymns.flatMap(({ number, title, lyrics }) => {
        const excerpt = lyrics.flatMap(({ lines }) => lines).find((line) => line.toLowerCase().includes(query));
        return excerpt ? [{ number, title, catalog: key, excerpt }] : [];
      }),
    );
  return { count: found.length, hymns: found.slice(Number(params.get("offset"))) };
}

function getContent({ pathname, searchParams }: URL): unknown {
  if (pathname === "/index.json") return CATALOGS;
  if (pathname === "/search") return search(searchParams);

  const [, key, page, file] = pathname.split("/");
  if (page === "index.json") return HYMNS[key]?.map(({ number, title }) => ({ number, title }));
  if (file === "content.json") return HYMNS[key]?.find(({ number }) => number === Number(page));
}

/** Stands in for `fetch`, so that tests never use the network. */
export async function fakeApi(input: RequestInfo | URL): Promise<Response> {
  const url = new URL(String(input));
  if (url.origin !== CONTENT_API_BASE_URL) throw new Error(`Unexpected request to ${url}`);
  const content = getContent(url);
  return content === undefined ? new Response(null, { status: 404 }) : Response.json(content);
}
