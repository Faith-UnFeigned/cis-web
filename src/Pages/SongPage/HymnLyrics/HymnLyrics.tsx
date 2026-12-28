import type { CSSProperties } from "react";
import { IconMusic } from "@tabler/icons-react";

import styles from "./HymnLyrics.module.scss";
import { findTypeface, READING_TYPEFACES } from "../../../styles/typefaces";
import type { HymnPart } from "../../../utils/hymnParts";
import type { ReadingSettings } from "../../../utils/useReadingSettings";

/** Verses with their number, and each chorus in a card under its label. */
export function HymnLyrics({
  parts,
  hymnalKey,
  settings,
}: {
  parts: HymnPart[];
  hymnalKey: string;
  settings: Pick<ReadingSettings, "size" | "typefaceId" | "alignment">;
}) {
  const typeface = findTypeface(READING_TYPEFACES, settings.typefaceId, hymnalKey);

  return (
    <div
      className={`${styles.lyrics} ${styles[settings.alignment]}`}
      style={
        {
          "--size": `calc(clamp(22px, 1.9vw, 27px) * ${(settings.size * typeface.scale).toFixed(3)})`,
          "--leading": typeface.lineHeight,
          fontFamily: typeface.family,
          fontWeight: typeface.weight,
          letterSpacing: typeface.letterSpacing,
        } as CSSProperties
      }
    >
      {parts.map((part, index) =>
        part.isRefrain ? (
          <section key={index} className={styles.chorus} aria-label={part.label ?? undefined}>
            <div className={styles.label}>
              <span className={styles.disc}>
                <IconMusic size={20} stroke={1.8} aria-hidden="true" />
              </span>
              {part.label}
            </div>
            <div className={styles.card}>
              <Lines lines={part.lines} />
            </div>
          </section>
        ) : (
          <section key={index} className={styles.verse} aria-label={part.label ?? undefined}>
            <span className={styles.verseNumber}>
              {part.verseNumber !== undefined && <span className={styles.disc}>{part.verseNumber}</span>}
            </span>
            <div>
              <Lines lines={part.lines} />
            </div>
          </section>
        ),
      )}
    </div>
  );
}

function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, index) => (
    <p key={index} className={styles.line}>
      {line}
    </p>
  ));
}
