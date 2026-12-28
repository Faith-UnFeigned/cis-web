import { useEffect, useRef } from "react";

// Safari before 16.4 only has the prefixed names.
type FullscreenDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => void;
};
type FullscreenElement = HTMLElement & { webkitRequestFullscreen?: () => void };

const isFullscreen = () => {
  const page: FullscreenDocument = document;
  return Boolean(page.fullscreenElement ?? page.webkitFullscreenElement);
};

const enter = async () => {
  const root: FullscreenElement = document.documentElement;
  await (root.requestFullscreen ? root.requestFullscreen() : root.webkitRequestFullscreen?.());
};

const exit = async () => {
  if (!isFullscreen()) return;
  const page: FullscreenDocument = document;
  await (page.exitFullscreen ? page.exitFullscreen() : page.webkitExitFullscreen?.());
};

/**
 * Hides the browser's own bars while the component is mounted. Where that isn't
 * possible, as on iPhone, nothing happens. `onExit` runs when the visitor leaves
 * full screen, e.g. with Escape, which browsers don't report as a key press.
 */
export function useBrowserFullscreen(onExit: () => void) {
  const onExitRef = useRef(onExit);
  onExitRef.current = onExit;
  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    enter()
      .then(() => {
        if (!mountedRef.current) return exit();
      })
      .catch(() => {
        // Refused by the browser. The view still covers the page.
      });

    const onChange = () => {
      if (!isFullscreen()) onExitRef.current();
    };
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    return () => {
      mountedRef.current = false;
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
      exit().catch(() => {});
    };
  }, []);
}
