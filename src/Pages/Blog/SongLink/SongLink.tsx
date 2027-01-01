import { IconArrowRight } from "@tabler/icons-react";
import { Link } from "react-router-dom";

import styles from "./SongLink.module.scss";
import { HymnalCover } from "../../../Components/HymnalCover/HymnalCover";
import { getSongUrl } from "../../../data/hymnalsConfig";

/** A card in a post that opens a hymn, or a hymnal at its first hymn. */
export function SongLink({
  hymnalKey,
  number = 1,
  title,
  details,
}: {
  hymnalKey: string;
  number?: number;
  title: string;
  details: string;
}) {
  return (
    <Link className={styles.link} to={getSongUrl(hymnalKey, number)}>
      <HymnalCover hymnalKey={hymnalKey} />
      <span className={styles.text}>
        <strong>{title}</strong>
        <span>{details}</span>
      </span>
      <IconArrowRight size={22} stroke={1.8} aria-hidden="true" />
    </Link>
  );
}
