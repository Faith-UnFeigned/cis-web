import styles from "./HymnBanner.module.scss";
import { DotArt } from "../../../Components/DotArt/DotArt";
import { formatHymnTitle } from "../../../utils/formatHymnTitle";

export function HymnBanner({
  number,
  title,
  hymnalTitle,
}: {
  number: number;
  title: string | undefined;
  hymnalTitle: string | undefined;
}) {
  return (
    <section className={styles.banner}>
      <DotArt name="staff" className={styles.dots} />
      <div className={styles.number}>{number}</div>
      <div>
        <h1>{title ? formatHymnTitle(title) : "\u00a0"}</h1>
        <p>{hymnalTitle}</p>
      </div>
    </section>
  );
}
