import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

import styles from "./IconButton.module.scss";

type IconButtonOwnProps = {
  /** Read by screen readers and shown as a tooltip. */
  label: string;
  /** `soft` on pages, `glass` on the stage, `plain` for quiet links. */
  variant?: "soft" | "glass" | "plain";
  children: ReactNode;
};

export type IconButtonProps = IconButtonOwnProps &
  (
    | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: never } & ButtonHTMLAttributes<HTMLButtonElement>)
  );

/** A round button holding one icon. Renders a link with `href`. */
export function IconButton({ label, variant = "soft", className, children, ...rest }: IconButtonProps) {
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(" ");

  if (rest.href !== undefined) {
    return (
      <a title={label} {...rest} aria-label={label} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" title={label} {...rest} aria-label={label} className={classes}>
      {children}
    </button>
  );
}
