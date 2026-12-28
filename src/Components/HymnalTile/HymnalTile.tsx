import { IconArrowRight } from "@tabler/icons-react";
import { Link } from "react-router-dom";

import styles from "./HymnalTile.module.scss";
import { describeHymnal, getSongUrl } from "../../data/hymnalsConfig";
import type { HymnalConfig } from "../../utils/types";
import { HymnalCover } from "../HymnalCover/HymnalCover";

/** A card that opens a hymnal at its first hymn. */
export function HymnalTile({ hymnal, onPick }: { hymnal: HymnalConfig; onPick: (key: string) => void }) {
  return (
    <Link className={styles.tile} to={getSongUrl(hymnal.key, 1)} onClick={() => onPick(hymnal.key)}>
      <HymnalCover hymnalKey={hymnal.key} size="large" />
      <span className={styles.text}>
        <span className={styles.title}>{hymnal.title}</span>
        <span className={styles.details}>{describeHymnal(hymnal)}</span>
      </span>
      <IconArrowRight size={22} stroke={1.8} aria-hidden="true" />
    </Link>
  );
}
