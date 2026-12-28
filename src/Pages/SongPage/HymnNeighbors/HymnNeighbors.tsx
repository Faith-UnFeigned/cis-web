import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { Link } from "react-router-dom";

import styles from "./HymnNeighbors.module.scss";
import { getSongUrl } from "../../../data/hymnalsConfig";
import { formatHymnTitle } from "../../../utils/formatHymnTitle";
import type { HymnSummary } from "../../../utils/types";

/** Links to the hymns before and after this one. */
export function HymnNeighbors({
  hymnalKey,
  previous,
  next,
}: {
  hymnalKey: string;
  previous: HymnSummary | undefined;
  next: HymnSummary | undefined;
}) {
  return (
    <nav className={styles.neighbors} aria-label="Nearby hymns">
      {previous && (
        <Link to={getSongUrl(hymnalKey, previous.number)} title="Previous hymn" className={styles.previous}>
          <IconChevronLeft size={22} stroke={1.8} aria-hidden="true" />
          <Title label="Previous hymn" hymn={previous} />
        </Link>
      )}
      {next && (
        <Link to={getSongUrl(hymnalKey, next.number)} title="Next hymn" className={styles.next}>
          <Title label="Next hymn" hymn={next} />
          <IconChevronRight size={22} stroke={1.8} aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}

function Title({ label, hymn }: { label: string; hymn: HymnSummary }) {
  return (
    <span className={styles.title}>
      <span className={styles.label}>{label}: </span>
      <span className={styles.number}>{hymn.number}</span>
      <span>{formatHymnTitle(hymn.title)}</span>
    </span>
  );
}
