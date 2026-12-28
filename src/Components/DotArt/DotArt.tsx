import type { CSSProperties } from "react";

import styles from "./DotArt.module.scss";

/** Size of each drawing in public/images/dots, and how it is cropped to fit. */
const DRAWINGS = {
  /** Loose stars behind a hero. */
  stars: { viewBox: "0 0 1440 760", fit: "xMidYMid slice", words: 0 },
  /** Rings with music notes, behind a hero card. */
  frame: { viewBox: "0 0 900 820", fit: "xMidYMid slice", words: 0 },
  /** A flowing staff with notes, kept to the right of a title. */
  staff: { viewBox: "0 0 960 300", fit: "xMaxYMid slice", words: 0 },
  /** Waves with words from the hymnals, one word at a time. */
  waves: { viewBox: "0 0 1440 325", fit: "xMidYMid slice", words: 11 },
} as const;

const SECONDS_PER_WORD = 5;

/** Decorative dot mesh. Takes its color from `color` and fills its parent. */
export function DotArt({ name, className }: { name: keyof typeof DRAWINGS; className?: string }) {
  const { viewBox, fit, words } = DRAWINGS[name];
  const file = `/images/dots/${name}.svg`;

  return (
    <svg
      aria-hidden="true"
      className={[styles.art, className].filter(Boolean).join(" ")}
      viewBox={viewBox}
      preserveAspectRatio={fit}
      style={{ "--cycle": `${words * SECONDS_PER_WORD}s` } as CSSProperties}
    >
      <use href={`${file}#art`} />
      {Array.from({ length: words }, (_, index) => (
        <use
          key={index}
          className={styles.word}
          href={`${file}#word-${index + 1}`}
          style={{ animationDelay: `${index * SECONDS_PER_WORD - 2}s` }}
        />
      ))}
    </svg>
  );
}
