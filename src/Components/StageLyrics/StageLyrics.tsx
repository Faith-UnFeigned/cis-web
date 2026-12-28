import type { CSSProperties } from "react";

import styles from "./StageLyrics.module.scss";
import { findTypeface, STAGE_TYPEFACES } from "../../styles/typefaces";
import { getTextFit, type HymnPart } from "../../utils/hymnParts";
import { useStageText } from "../../utils/useStageText";

/**
 * One verse or chorus on the stage, in the typeface picked in the Present view.
 * Verses are white. Only choruses are italic and in the theme's accent, which
 * the parent sets as `--accent`.
 */
export function StageLyrics({
  part,
  hymnalKey,
  fit,
  scale = 1,
  labelClassName,
}: {
  part: HymnPart;
  hymnalKey: string;
  /** What the text has to fit: the hymn of the day `card`, or the whole `screen`. */
  fit: "card" | "screen";
  scale?: number;
  labelClassName?: string;
}) {
  const typeface = findTypeface(STAGE_TYPEFACES, useStageText().typefaceId, hymnalKey);

  return (
    <div className={`${styles.lyrics} ${styles[fit]}`} data-refrain={part.isRefrain}>
      <p className={[styles.label, labelClassName].filter(Boolean).join(" ")}>{part.label ?? "\u00a0"}</p>
      <div
        className={`${styles.lines} ${styles[getTextFit(part.lines)]}`}
        style={
          {
            "--scale": (typeface.scale * scale).toFixed(3),
            fontFamily: typeface.family,
            fontWeight: typeface.weight,
            lineHeight: typeface.lineHeight,
            letterSpacing: typeface.letterSpacing,
          } as CSSProperties
        }
      >
        {part.lines.map((line, index) => (
          <p key={index}>{line}</p>
        ))}
      </div>
    </div>
  );
}
