import { expect, it } from "vitest";

import { formatHymnTitle } from "./formatHymnTitle";

it.each([
  ["YESU NI MKOMBOZI", "Yesu Ni Mkombozi"],
  ["Praise God!", "Praise God!"],
  ["", ""],
  ["123", "123"],
])("shows %j as %j", (title, expected) => {
  expect(formatHymnTitle(title)).toBe(expected);
});
