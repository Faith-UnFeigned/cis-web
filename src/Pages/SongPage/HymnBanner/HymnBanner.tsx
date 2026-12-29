import styles from "./HymnBanner.module.scss";
import { DotArt } from "../../../Components/DotArt/DotArt";
import { formatHymnTitle } from "../../../utils/formatHymnTitle";

/** Number and title of the hymn, and of another one under the same number, such as 84a. */
export function HymnBanner({
  number,
  title,
  hymnalTitle,
  isSubHymn = false,
}: {
  number: number | string;
  title: string | undefined;
  hymnalTitle?: string;
  /** Another hymn under the same number: smaller text, and only as tall as its number and title. */
  isSubHymn?: boolean;
}) {
  const Title = isSubHymn ? "h2" : "h1";

  return (
    <section className={`${styles.banner} ${isSubHymn ? styles.compact : ""}`}>
      <DotArt name="staff" className={styles.dots} />
      <div className={styles.number}>{number}</div>
      <div>
        <Title>{title ? formatHymnTitle(title) : "\u00a0"}</Title>
        {hymnalTitle && <p>{hymnalTitle}</p>}
      </div>
    </section>
  );
}
