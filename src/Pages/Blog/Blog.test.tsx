import { screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { getPosts, getPostUrl } from "../../data/posts";
import { renderApp } from "../../test/renderApp";
import { POST_TEXTS } from "./posts";

const NOT_FOUND = "404 Not Found";
const [newest, ...older] = getPosts(null);
const oldest = older[older.length - 1];
const getDayBefore = (date: string) => new Date(Date.parse(date) - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

const getTitles = () =>
  within(screen.getByRole("main"))
    .getAllByRole("link")
    .flatMap((link) => within(link).queryAllByRole("heading").map((heading) => heading.textContent));

/** Shows the site as visitors see it on a day, without the posts still to come. */
function visitOn(day: string) {
  vi.stubEnv("DEV", false);
  vi.useFakeTimers({ toFake: ["Date"], now: new Date(`${day}T12:00:00`) });
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.useRealTimers();
});

describe("the blog", () => {
  it("lists every post, newest first, and filters them by topic", async () => {
    const { user } = renderApp("/blog");
    expect(getTitles()).toEqual([newest, ...older].map(({ title }) => title));

    await user.click(screen.getByRole("button", { name: "Stories" }));
    const stories = getPosts(null).filter(({ topic }) => topic === "Stories");
    expect(getTitles()).toEqual(stories.map(({ title }) => title));
  });

  it("opens a post, with links to others", async () => {
    const { user, getAddress } = renderApp("/blog");
    await user.click(screen.getByRole("link", { name: new RegExp(newest.title) }));

    expect(getAddress()).toBe(getPostUrl(newest.slug));
    expect(screen.getByRole("heading", { level: 1, name: newest.title })).toBeDefined();
    expect(document.title).toContain(newest.title);
    expect(getTitles()).toEqual(older.slice(0, 2).map(({ title }) => title));
  });

  it("has a text for every post, and no other", () => {
    expect(Object.keys(POST_TEXTS).sort()).toEqual(getPosts(null).map(({ slug }) => slug).sort());
  });

  it("shows an unknown post as not found", () => {
    renderApp("/blog/nothing-here");
    expect(screen.getByRole("heading", { name: NOT_FOUND })).toBeDefined();
  });
});

describe("a post whose day hasn't come", () => {
  it("is hidden, with the links to the blog", () => {
    visitOn(getDayBefore(oldest.date));
    renderApp(getPostUrl(oldest.slug));
    expect(screen.getByRole("heading", { name: NOT_FOUND })).toBeDefined();
    expect(screen.queryByRole("link", { name: "Blog" })).toBeNull();
  });

  it("appears on its day", () => {
    visitOn(oldest.date);
    renderApp("/blog");
    expect(getTitles()).toEqual([oldest.title]);
    // In the header and the footer.
    expect(screen.getAllByRole("link", { name: "Blog" })).toHaveLength(2);
  });
});
