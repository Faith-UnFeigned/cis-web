import type { CSSProperties, ReactNode } from "react";

import styles from "./PopoverPanel.module.scss";

/**
 * The raised surface of a menu or options panel. Position it with `className`
 * or `style`; close it with `useDismiss`.
 */
export function PopoverPanel({
  label,
  className,
  style,
  children,
}: {
  label: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div role="group" aria-label={label} className={[styles.panel, className].filter(Boolean).join(" ")} style={style}>
      {children}
    </div>
  );
}

/** A labelled control inside a panel. */
export function PanelSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.section}>
      <p>{title}</p>
      {children}
    </div>
  );
}
