import { IconArrowUpRight } from "@tabler/icons-react";

import styles from "./LinkCard.module.scss";

export interface LinkCardItem {
  label: string;
  href: string;
}

/** A list of links to other sites. */
export function LinkCard({ links }: { links: LinkCardItem[] }) {
  return (
    <ul className={styles.card}>
      {links.map(({ label, href }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer">
            <span>{label}</span>
            <IconArrowUpRight size={20} stroke={1.8} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
