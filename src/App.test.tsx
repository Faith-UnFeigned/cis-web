import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderApp } from "./test/renderApp";

const HOME = "Sing together in spirit and truth.";

describe("old links", () => {
  it("opens hymn links that include the hymnal's folder", async () => {
    const { getAddress } = renderApp("/songs/kikuyu/gikuyu/1");
    expect(await screen.findByRole("heading", { level: 1, name: "Rwimbo" })).toBeDefined();
    expect(getAddress()).toBe("/songs/gikuyu/1");
  });

  it("opens the hymnal under its old name", async () => {
    renderApp("/songs/kikuyu/1");
    expect(await screen.findByRole("heading", { level: 1, name: "Rwimbo" })).toBeDefined();
  });

  it("sends the removed info page home", () => {
    const { getAddress } = renderApp("/info");
    expect(getAddress()).toBe("/");
    expect(screen.getByRole("heading", { name: HOME })).toBeDefined();
  });
});

describe("pages", () => {
  it.each([
    ["/", HOME],
    ["/blog", "News and stories behind the songs."],
    ["/privacy-policy", "Privacy Policy"],
    ["/terms", "Terms & Conditions"],
    ["/nowhere", "404 Not Found"],
  ])("%s shows %s", (address, heading) => {
    renderApp(address);
    expect(screen.getByRole("heading", { level: 1, name: heading })).toBeDefined();
  });

  it("shows an unknown hymnal as not found", async () => {
    renderApp("/songs/unknown/1");
    expect(await screen.findByRole("heading", { name: "404 Not Found" })).toBeDefined();
  });
});

describe("the saved hymnal", () => {
  it("opens its last hymn instead of the home page", async () => {
    localStorage.setItem("preferredHymnal", JSON.stringify("english"));
    localStorage.setItem("lastOpenedHymn", "12");
    const { getAddress } = renderApp("/");
    await waitFor(() => expect(getAddress()).toBe("/songs/english/12"));
  });

  it("is forgotten when the visitor goes home from a hymn", async () => {
    localStorage.setItem("preferredHymnal", JSON.stringify("english"));
    const { user, getAddress } = renderApp("/songs/english/1");
    await user.click((await screen.findAllByRole("link", { name: "Christ in Song" }))[0]);

    expect(await screen.findByRole("heading", { name: HOME })).toBeDefined();
    expect(getAddress()).toBe("/");
  });
});
