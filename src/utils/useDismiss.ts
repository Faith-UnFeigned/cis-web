import { useEffect, useRef, type RefObject } from "react";

/**
 * Closes a menu on Escape, or on a press outside `ref`, while `open`.
 * Put `ref` around both the menu and the button that opens it; Escape moves
 * focus back to that button, found by its `aria-expanded`.
 */
export function useDismiss<T extends HTMLElement>(open: boolean, onDismiss: () => void): RefObject<T> {
  const ref = useRef<T>(null);
  const onDismissRef = useRef(onDismiss);
  onDismissRef.current = onDismiss;

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) onDismissRef.current();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      event.preventDefault();
      ref.current?.querySelector<HTMLElement>("[aria-expanded=true]")?.focus();
      onDismissRef.current();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return ref;
}
