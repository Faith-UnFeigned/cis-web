import { screen, waitFor, within } from "@testing-library/react";
import { expect, it } from "vitest";

import { renderApp } from "../../test/renderApp";

it("shows the title, verses and choruses", async () => {
  renderApp("/songs/english/1");

  const chorus = await screen.findByRole("region", { name: "Chorus" });
  expect(within(chorus).getByText("Sing the chorus")).toBeDefined();
  expect(within(screen.getByRole("region", { name: "Verse 2" })).getByText("Second verse")).toBeDefined();
  expect(screen.getByRole("heading", { level: 1, name: "Morning Song" })).toBeDefined();
});

it("uses the hymnal's own word for chorus", async () => {
  renderApp("/songs/gikuyu/1");
  expect(await screen.findByRole("region", { name: "Corus" })).toBeDefined();
});

it("shows one banner for a second hymn under the same number", async () => {
  renderApp("/songs/english/84");

  expect(await screen.findAllByRole("heading", { level: 2, name: "Second Hymn" })).toHaveLength(1);
  expect(screen.getAllByText("84a")).toHaveLength(1);
  expect(screen.getByRole("heading", { level: 1, name: "Main Hymn" })).toBeDefined();
  expect(screen.getAllByRole("region", { name: "Verse 1" })).toHaveLength(2);
});

it("says when the hymnal has no such hymn", async () => {
  renderApp("/songs/english/999");
  expect(await screen.findByRole("heading", { name: "No hymn 999 here" })).toBeDefined();
});

it("searches only its own hymnal", async () => {
  const { user, getAddress } = renderApp("/songs/english/1");
  const list = within(await screen.findByRole("navigation", { name: "Hymn list" }));
  await list.findByRole("link", { name: /Evening Song/ });

  await user.type(screen.getByRole("textbox", { name: "Search this hymnal" }), "verse");
  // Its title has no "verse", so it comes from the lyrics.
  await user.click(await list.findByRole("link", { name: /Evening verse/ }));
  await waitFor(() => expect(getAddress()).toBe("/songs/english/12"));
  expect(list.queryByText(/Sea/)).toBeNull();
});
