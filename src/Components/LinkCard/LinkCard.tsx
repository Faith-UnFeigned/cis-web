import { IconArrowUpRight } from "@tabler/icons-react";

import styles from "./LinkCard.module.scss";

/** A list of links to other sites. */
export function LinkCard({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className={styles.card}>
      {links.map(({ label, href }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noopener noreferrer">
            {label}
            <IconArrowUpRight size={20} stroke={1.8} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
