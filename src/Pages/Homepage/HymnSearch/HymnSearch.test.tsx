import { screen, waitFor, within } from "@testing-library/react";
import { expect, it } from "vitest";

import { renderApp } from "../../../test/renderApp";

const getField = () => screen.getByRole("textbox", { name: "Search all hymnals" });
const findResults = async () => within(await screen.findByRole("group", { name: "Search results" }));

it("finds titles in every hymnal", async () => {
  const { user } = renderApp("/");
  await user.type(getField(), "song");

  const results = await findResults();
  expect(await results.findByRole("link", { name: /Morning Song.*Christ In Song/ })).toBeDefined();
  expect(await results.findByRole("link", { name: /Song of the Sea.*SDA Hymnal/ })).toBeDefined();
});

it("finds lyrics and shows the line", async () => {
  const { user } = renderApp("/");
  await user.type(getField(), "lantern");

  const result = await (await findResults()).findByRole("link", { name: /The lantern on the hills/ });
  expect(result.getAttribute("href")).toBe("/songs/sdah/2");
});

it("opens the first result with Enter", async () => {
  const { user, getAddress } = renderApp("/");
  await user.type(getField(), "84{Enter}");

  await waitFor(() => expect(getAddress()).toBe("/songs/english/84"));
});

it("says when nothing was found", async () => {
  const { user } = renderApp("/");
  await user.type(getField(), "zzzz");

  expect(await (await findResults()).findByText(/Nothing found in any hymnal/)).toBeDefined();
});
