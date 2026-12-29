import { renderHook, waitFor } from "@testing-library/react";
import { expect, it } from "vitest";

import { ALL_HYMNALS, useHymnMatches } from "./useHymnMatches";

const HYMNS = [
  { number: 112, title: "Glory", catalog: "a" },
  { number: 120, title: "Hinário", catalog: "a" },
  { number: 12, title: "The Glory Song", catalog: "a" },
  { number: 12, title: "Glory Be", catalog: "b" },
];

const find = (hymnal: string | null, text: string) =>
  renderHook(() => useHymnMatches(hymnal, HYMNS, text)).result.current.titleMatches.map(
    ({ number, title }) => `${number} ${title}`,
  );

it("puts the exact number first, then numbers that start with it", () => {
  expect(find(ALL_HYMNALS, "12")).toEqual(["12 The Glory Song", "12 Glory Be", "120 Hinário", "112 Glory"]);
});

it("puts the closest title first across all hymnals", () => {
  expect(find(ALL_HYMNALS, "glory")).toEqual(["112 Glory", "12 Glory Be", "12 The Glory Song"]);
});

it("keeps the order of the list within one hymnal", () => {
  expect(find("a", "glory")).toEqual(["112 Glory", "12 The Glory Song", "12 Glory Be"]);
});

it("ignores accents, capitals and spaces around the text", () => {
  expect(find(ALL_HYMNALS, " HINARIO ")).toEqual(["120 Hinário"]);
});

it("lists a hymn once when its title and lyrics both match", async () => {
  // In the fake API, "song" is not in any lyrics, but "second" is in those of hymns 1 and 84.
  const hymns = [{ number: 84, title: "Second to None" }];
  const { result } = renderHook(() => useHymnMatches("english", hymns, "second"));

  await waitFor(() => expect(result.current.status).toBe("done"));
  expect(result.current.titleMatches.map(({ number }) => number)).toEqual([84]);
  expect(result.current.lyricsMatches.map(({ number }) => number)).toEqual([1]);
});
