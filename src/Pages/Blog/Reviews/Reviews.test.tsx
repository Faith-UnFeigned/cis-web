import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import { Reviews, type Review } from "./Reviews";

const REVIEWS: Review[] = [
  { text: "First", store: "App Store", date: "May 2024" },
  { text: "Second", store: "Google Play", date: "June 2024" },
  { text: "Third", store: "Google Play", date: "July 2024" },
];

it("moves one card at a time, and goes round at the ends", () => {
  render(<Reviews reviews={REVIEWS} />);
  const list = screen.getByRole("list", { name: "Reviews" });
  const scrollTo = vi.fn(({ left }: { left: number }) => (list.scrollLeft = left));
  Object.defineProperties(list, {
    scrollWidth: { value: 300 },
    clientWidth: { value: 100 },
    scrollTo: { value: scrollTo },
  });
  Object.defineProperty(list.firstElementChild, "clientWidth", { value: 100 });
  list.style.columnGap = "0px";

  const next = screen.getByRole("button", { name: "Next review" });
  fireEvent.click(next);
  expect(list.scrollLeft).toBe(100);
  fireEvent.click(next);
  expect(list.scrollLeft).toBe(200);
  fireEvent.click(next);
  expect(list.scrollLeft).toBe(0);
  fireEvent.click(screen.getByRole("button", { name: "Previous review" }));
  expect(list.scrollLeft).toBe(200);
});
