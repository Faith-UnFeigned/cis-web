import { cleanup, configure } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

import { fakeApi } from "./fakeApi";

// Search waits for a pause in typing, and CI machines can be slow.
configure({ asyncUtilTimeout: 5000 });

// What jsdom lacks.
window.matchMedia = (query) =>
  ({ matches: false, media: query, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList;
window.scrollTo = () => {};
Element.prototype.scrollTo = () => {};
Element.prototype.scrollIntoView = () => {};

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn(fakeApi));
});

afterEach(() => {
  cleanup();
  localStorage.clear();
});
