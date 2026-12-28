import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";

import styles from "./Button.module.scss";

type ButtonOwnProps = {
  /** `primary` for the one main action, `soft` for the rest, `glass` on the stage. */
  variant?: "primary" | "soft" | "glass";
  size?: "small" | "medium" | "large";
  icon?: ReactNode;
  /** Shows only the icon on phones. Needs `icon` and an `aria-label`. */
  iconOnlyOnPhone?: boolean;
  fullWidth?: boolean;
};

export type ButtonProps = ButtonOwnProps &
  (
    | ({ to: LinkProps["to"]; href?: never } & Omit<LinkProps, "to">)
    | ({ href: string; to?: never } & AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ to?: never; href?: never } & ButtonHTMLAttributes<HTMLButtonElement>)
  );

/** A pill button. Renders a router link with `to`, a plain link with `href`. */
export function Button({
  variant = "primary",
  size = "medium",
  icon,
  iconOnlyOnPhone = false,
  fullWidth = false,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    iconOnlyOnPhone && styles.iconOnlyOnPhone,
    fullWidth && styles.fullWidth,
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const content = (
    <>
      {icon}
      <span className={styles.label}>{children}</span>
    </>
  );

  if (rest.to !== undefined) {
    return (
      <Link {...rest} className={classes}>
        {content}
      </Link>
    );
  }
  if (rest.href !== undefined) {
    return (
      <a {...rest} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" {...rest} className={classes}>
      {content}
    </button>
  );
}
