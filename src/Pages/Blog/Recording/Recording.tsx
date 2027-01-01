import type { ReactNode } from "react";

import styles from "./Recording.module.scss";

/**
 * A silent screen recording in a post. Plays only when pressed, and loads only then.
 * `name` is a pair of files in `public/recordings`: the video as `.mp4` and the picture
 * shown before it plays as `.jpg`. A tall recording is shown at the width of a phone.
 */
export function Recording({
  name,
  label,
  caption,
  width,
  height,
}: {
  name: string;
  /** What the recording shows, for screen readers. */
  label: string;
  /** Shown under it, for telling recordings apart. */
  caption?: string;
  width: number;
  height: number;
}) {
  return (
    <figure className={height > width ? `${styles.recording} ${styles.tall}` : styles.recording}>
      <video
        aria-label={label}
        src={`/recordings/${name}.mp4`}
        poster={`/recordings/${name}.jpg`}
        width={width}
        height={height}
        preload="none"
        controls
        muted
        playsInline
      />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Puts tall recordings side by side where there is room. */
export function RecordingRow({ children }: { children: ReactNode }) {
  return <div className={styles.row}>{children}</div>;
}

/** A small screenshot of a phone in a post, from `public/images/blog`. Goes in a `RecordingRow`. */
export function Screenshot({
  name,
  alt,
  caption,
  width,
  height,
}: {
  name: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}) {
  return (
    <figure className={`${styles.recording} ${styles.tall} ${styles.small}`}>
      <img src={`/images/blog/${name}.png`} alt={alt} width={width} height={height} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
