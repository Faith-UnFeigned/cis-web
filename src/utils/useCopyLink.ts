import { useEffect, useState } from "react";

const LABELS = {
  idle: "Copy link",
  copied: "Link copied",
  failed: "Couldn’t copy",
};

/** Copies the address of the page. `label` says how it went for a moment. */
export function useCopyLink() {
  const [status, setStatus] = useState<keyof typeof LABELS>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timeoutId = window.setTimeout(() => setStatus("idle"), 2500);
    return () => window.clearTimeout(timeoutId);
  }, [status]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin + window.location.pathname);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return { status, label: LABELS[status], copyLink };
}
