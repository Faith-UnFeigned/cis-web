import { describe, expect, it } from "vitest";

import { parseHymn, parseHymnIndex } from "./contentApi";

describe("parseHymn", () => {
  it("drops lyrics without lines and keeps the rest", () => {
    const verse = { type: "verse", index: 1, lines: ["One"] };
    expect(parseHymn({ number: 1, title: "Song", lyrics: [verse, { type: "verse" }, null] }).lyrics).toEqual([verse]);
  });

  it.each([null, {}, { number: 1, title: "Song" }, { title: "Song", lyrics: [] }])("rejects %j", (json) => {
    expect(() => parseHymn(json)).toThrow("malformed");
  });
});

describe("parseHymnIndex", () => {
  it("sorts by number and drops entries without a number or title", () => {
    const hymns = parseHymnIndex([{ number: 10, title: "B" }, { number: 2, title: "A" }, { title: "C" }, { number: 3 }]);
    expect(hymns.map(({ number }) => number)).toEqual([2, 10]);
  });

  it("rejects anything but a list", () => {
    expect(() => parseHymnIndex({})).toThrow("malformed");
  });
});
