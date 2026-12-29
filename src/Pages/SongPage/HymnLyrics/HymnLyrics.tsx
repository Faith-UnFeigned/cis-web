import { Fragment, type CSSProperties } from "react";
import { IconMusic } from "@tabler/icons-react";

import styles from "./HymnLyrics.module.scss";
import { findTypeface, getInterfaceFont } from "../../../styles/typefaces";
import type { HymnPart } from "../../../utils/hymnParts";
import type { ReadingSettings } from "../../../utils/useReadingSettings";
import { HymnBanner } from "../HymnBanner/HymnBanner";

/**
 * Verses with their number, and each chorus in a card under its label. Another
 * hymn under the same number, such as 84a, starts with a banner.
 */
export function HymnLyrics({
  parts,
  hymnalKey,
  settings,
}: {
  parts: HymnPart[];
  hymnalKey: string;
  settings: Pick<ReadingSettings, "size" | "typefaceId" | "alignment">;
}) {
  const typeface = findTypeface(settings.typefaceId, hymnalKey, "reading");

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
      {parts.map((part, index) => (
        <Fragment key={index}>
          {part.subHymn && part.subHymn !== parts[index - 1]?.subHymn && (
            <div className={styles.banner} style={{ fontFamily: getInterfaceFont(hymnalKey) }}>
              <HymnBanner number={part.subHymn.number} title={part.subHymn.title} titleAs="h2" />
            </div>
          )}
          <Part part={part} />
        </Fragment>
      ))}
    </div>
  );
}

function Part({ part }: { part: HymnPart }) {
  return part.isRefrain ? (
    <section className={styles.chorus} aria-label={part.label ?? undefined}>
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
    <section className={styles.verse} aria-label={part.label ?? undefined}>
      <span className={styles.verseNumber}>
        {part.verseNumber !== undefined && <span className={styles.disc}>{part.verseNumber}</span>}
      </span>
      <div>
        <Lines lines={part.lines} />
      </div>
    </section>
  );
}

function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, index) => (
    <p key={index} className={styles.line}>
      {line}
    </p>
  ));
}
