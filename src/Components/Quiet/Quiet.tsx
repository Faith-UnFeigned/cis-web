import type { ReactNode } from "react";

import styles from "./Quiet.module.scss";

/** The quiet half of a two-tone headline: `Sing together <Quiet>in spirit</Quiet>`. */
export function Quiet({ children, block = false }: { children: ReactNode; block?: boolean }) {
  return <span className={block ? `${styles.quiet} ${styles.block}` : styles.quiet}>{children}</span>;
}
