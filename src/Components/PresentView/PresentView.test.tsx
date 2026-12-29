import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { expect, it } from "vitest";

import { renderApp } from "../../test/renderApp";

async function present(address: string) {
  const app = renderApp(address);
  await app.user.click(await screen.findByRole("button", { name: "Present" }));
  const stage = within(screen.getByRole("dialog", { name: "Presenting this hymn" }));
  return { ...app, stage };
}

it("shows one verse or chorus at a time", async () => {
  const { user, stage } = await present("/songs/english/1");
  expect(stage.getByText("Verse 1")).toBeDefined();
  expect(stage.getByText("First verse, line two")).toBeDefined();
  expect(stage.queryByText("Sing the chorus")).toBeNull();

  await user.keyboard("{ArrowRight}");
  expect(stage.getByText("Chorus")).toBeDefined();
  expect(stage.getByText("Sing the chorus")).toBeDefined();
  expect(stage.queryByText("First verse, line two")).toBeNull();

  await user.keyboard("{ArrowLeft}");
  expect(stage.getByText("Verse 1")).toBeDefined();
});

it("stops at the first and last slide", async () => {
  const { user, stage } = await present("/songs/english/1");
  expect(stage.getByRole("button", { name: "Previous verse" })).toHaveProperty("disabled", true);

  await user.keyboard("{ArrowLeft}");
  expect(stage.getByText("Verse 1")).toBeDefined();

  await user.keyboard("{ArrowRight>5/}");
  expect(stage.getByText("Verse 2")).toBeDefined();
  expect(stage.getByRole("button", { name: "Next verse" })).toHaveProperty("disabled", true);
});

it("changes slide with a sideways swipe only", async () => {
  const { stage } = await present("/songs/english/1");
  const swipe = (x: number, y: number) => {
    const line = stage.getAllByRole("paragraph")[0];
    fireEvent.touchStart(line, { touches: [{ clientX: 200, clientY: 200 }] });
    fireEvent.touchEnd(line, { changedTouches: [{ clientX: 200 + x, clientY: 200 + y }] });
  };

  swipe(-60, 100);
  expect(stage.getByText("Verse 1")).toBeDefined();
  swipe(-100, 10);
  expect(stage.getByText("Chorus")).toBeDefined();
  swipe(100, 10);
  expect(stage.getByText("Verse 1")).toBeDefined();
});

it("has no slide for the title of a second hymn, but names it", async () => {
  const { user, stage } = await present("/songs/english/84");
  expect(within(stage.getByRole("group", { name: "Verses and choruses" })).getAllByRole("button")).toHaveLength(3);
  expect(stage.getByRole("button", { name: "Hymn 84, Main Hymn. Go to another hymn" })).toBeDefined();

  await user.keyboard("{ArrowRight}");
  expect(stage.getByText("84a · Verse 1")).toBeDefined();
  expect(stage.getByText("Second hymn, verse one")).toBeDefined();
  expect(stage.getByRole("button", { name: "Hymn 84a, Second Hymn. Go to another hymn" })).toBeDefined();
});

it("goes to another hymn by number, from its first slide", async () => {
  const { user, stage, getAddress } = await present("/songs/english/1");
  await user.keyboard("{ArrowRight}");

  await user.keyboard("84");
  expect(stage.getByText("Main Hymn")).toBeDefined();
  await user.keyboard("{Enter}");

  expect(await stage.findByText("Main verse")).toBeDefined();
  expect(getAddress()).toBe("/songs/english/84");
});

it("doesn't go to a number the hymnal lacks", async () => {
  const { user, stage, getAddress } = await present("/songs/english/1");
  await user.keyboard("77{Enter}");

  expect(stage.getByText("No hymn 77 in Christ In Song")).toBeDefined();
  expect(getAddress()).toBe("/songs/english/1");
});

it("goes back one step at a time with Escape", async () => {
  const { user, stage } = await present("/songs/english/1");
  await user.keyboard("h");
  expect(stage.getByText(/bring the controls back/)).toBeDefined();

  await user.keyboard("{Escape}");
  expect(stage.queryByText(/bring the controls back/)).toBeNull();

  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});
