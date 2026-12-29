import { describe, expect, it } from "vitest";

import { getHymnParts, getRefrainLabel, getStageLabel, getTextFit } from "./hymnParts";
import type { HymnalConfig, HymnLyricBlock } from "./types";

const hymnal: HymnalConfig = { key: "test", title: "Test", language: "Test", count: 1 };
const read = (...lyrics: HymnLyricBlock[]) => getHymnParts({ number: 84, title: "Main", lyrics }, hymnal);

describe("getHymnParts", () => {
  it("keeps verses and choruses in singing order", () => {
    const parts = read(
      { type: "verse", index: 1, lines: ["One"] },
      { type: "refrain", lines: ["Sing"] },
      { type: "verse", index: 2, lines: ["Two"] },
    );

    expect(parts.map(({ label, isRefrain, lines }) => [label, isRefrain, lines])).toEqual([
      ["Verse 1", false, ["One"]],
      ["Chorus", true, ["Sing"]],
      ["Verse 2", false, ["Two"]],
    ]);
  });

  it("gives a verse without a number no label", () => {
    expect(read({ type: "verse", lines: ["One"] })[0].label).toBeNull();
  });

  it("marks what follows a heading as another hymn, without a part for the heading", () => {
    const parts = read(
      { type: "verse", index: 1, lines: ["Main"] },
      { type: "heading", number: "84a", lines: ["Second", "Hymn"] },
      { type: "verse", index: 1, lines: ["One"] },
      { type: "refrain", lines: ["Sing"] },
    );

    expect(parts.map(getStageLabel)).toEqual(["Verse 1", "84a · Verse 1", "84a · Chorus"]);
    expect(parts[0].subHymn).toBeUndefined();
    expect(parts[1].subHymn).toEqual({ number: "84a", title: "Second Hymn" });
    // The page shows one banner for all the parts which share it.
    expect(parts[2].subHymn).toBe(parts[1].subHymn);
  });
});

describe("getStageLabel", () => {
  it("is null when there is nothing to show", () => {
    expect(getStageLabel(read({ type: "verse", lines: ["One"] })[0])).toBeNull();
  });
});

describe("getRefrainLabel", () => {
  it.each([
    [undefined, "Chorus"],
    ["CIINDULULO", "Ciindululo"],
    ["Ciindululo", "Ciindululo"],
  ])("turns %s into %s", (refrainLabel, expected) => {
    expect(getRefrainLabel({ ...hymnal, refrainLabel })).toBe(expected);
  });
});

describe("getTextFit", () => {
  it.each([
    [4, 36, "short"],
    [5, 36, "medium"],
    [4, 37, "medium"],
    [7, 10, "long"],
    [1, 45, "long"],
  ])("%i lines of %i letters are %s", (lines, letters, expected) => {
    expect(getTextFit(Array(lines).fill("a".repeat(letters)))).toBe(expected);
  });
});
