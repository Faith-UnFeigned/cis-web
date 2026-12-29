import styles from "./HymnBanner.module.scss";
import { DotArt } from "../../../Components/DotArt/DotArt";
import { formatHymnTitle } from "../../../utils/formatHymnTitle";

/** Number and title of the hymn, and of another one under the same number, such as 84a. */
export function HymnBanner({
  number,
  title,
  hymnalTitle,
  titleAs: Title = "h1",
}: {
  number: number | string;
  title: string | undefined;
  hymnalTitle?: string;
  titleAs?: "h1" | "h2";
}) {
  return (
    <section className={styles.banner}>
      <DotArt name="staff" className={styles.dots} />
      <div className={styles.number}>{number}</div>
      <div>
        <Title>{title ? formatHymnTitle(title) : "\u00a0"}</Title>
        {hymnalTitle && <p>{hymnalTitle}</p>}
      </div>
    </section>
  );
}
