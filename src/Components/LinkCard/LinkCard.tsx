import { IconArrowUpRight, type Icon as TablerIcon } from "@tabler/icons-react";

import styles from "./LinkCard.module.scss";

export type LinkCardItem = { label: string; Icon?: TablerIcon } & (
  | { href: string; onClick?: never }
  | { onClick: () => void; href?: never }
);

/** A list of links to other sites, or of actions with `onClick`. */
export function LinkCard({ links }: { links: LinkCardItem[] }) {
  return (
    <ul className={styles.card}>
      {links.map(({ label, Icon, href, onClick }) => {
        const content = (
          <>
            {Icon && <Icon size={22} stroke={1.8} aria-hidden="true" />}
            <span>{label}</span>
          </>
        );
        return (
          <li key={label}>
            {href !== undefined ? (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {content}
                <IconArrowUpRight size={20} stroke={1.8} aria-hidden="true" />
              </a>
            ) : (
              <button type="button" onClick={onClick}>
                {content}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
