import { useEffect, type RefObject } from "react";

/**
 * For a view that covers the whole page: moves focus to it, keeps the page
 * underneath out of reach, and gives focus back when the view closes. Render
 * the view in a portal on `document.body`, outside of #root.
 */
export function useCoverPage(ref: RefObject<HTMLElement>) {
  useEffect(() => {
    const page = document.getElementById("root");
    const previousFocus = document.activeElement as HTMLElement | null;
    const { overflow } = document.documentElement.style;

    page?.setAttribute("inert", "");
    document.documentElement.style.overflow = "hidden";
    ref.current?.focus({ preventScroll: true });

    return () => {
      page?.removeAttribute("inert");
      document.documentElement.style.overflow = overflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, [ref]);
}
