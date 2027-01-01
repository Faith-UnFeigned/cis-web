import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { SearchIllustration } from "./Illustrations";

/** Moves the time on by whole steps: each one starts its timer only when it is shown. */
const wait = (times: number) => {
  for (let i = 0; i < times; i++) act(() => void vi.advanceTimersByTime(100));
};
const getStep = () => document.querySelector("[data-step]")?.getAttribute("data-step");

function setReducedMotion(matches: boolean) {
  vi.spyOn(window, "matchMedia").mockImplementation(
    (media) => ({ matches, media, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList,
  );
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(private onChange: (entries: { isIntersecting: boolean }[]) => void) {}
      observe() {
        this.onChange([{ isIntersecting: true }]);
      }
      disconnect() {}
    },
  );
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("plays over and over, and stops when paused", () => {
  render(<SearchIllustration />);
  expect(getStep()).toBe("0");
  wait(22);
  expect(getStep()).toBe("3");
  wait(45);
  expect(getStep()).toBe("0");

  fireEvent.click(screen.getByRole("button", { name: "Pause animation" }));
  wait(100);
  expect(getStep()).toBe("0");
});

it("stays on its full picture for visitors who ask for less motion, until they press play", () => {
  setReducedMotion(true);
  render(<SearchIllustration />);
  wait(100);
  expect(getStep()).toBe("3");

  fireEvent.click(screen.getByRole("button", { name: "Play animation" }));
  expect(getStep()).toBe("0");
});
