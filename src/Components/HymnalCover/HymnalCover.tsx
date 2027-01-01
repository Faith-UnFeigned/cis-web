import styles from "./HymnalCover.module.scss";
import { getCoverColor } from "../../styles/hymnalCovers";

/** A small book drawn in the hymnal's color. Decorative, so always show the title too. */
export function HymnalCover({ hymnalKey, size = "medium" }: { hymnalKey: string; size?: "tiny" | "small" | "medium" | "large" | "huge" }) {
  return (
    <span
      aria-hidden="true"
      className={`${styles.cover} ${styles[size]}`}
      style={{ backgroundColor: getCoverColor(hymnalKey) }}
    />
  );
}
