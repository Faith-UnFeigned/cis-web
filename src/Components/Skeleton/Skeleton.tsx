import type { CSSProperties } from "react";

import styles from "./Skeleton.module.scss";

/** Pulsing bars that hold the place of text while it loads. */
export function Skeleton({ label, lines, height = 20 }: { label: string; lines: string[]; height?: number }) {
  return (
    <div
      className={styles.skeleton}
      role="status"
      aria-label={label}
      style={{ "--line-height": `${height}px` } as CSSProperties}
    >
      {lines.map((width, index) => (
        <span key={index} style={{ width }} />
      ))}
    </div>
  );
}
