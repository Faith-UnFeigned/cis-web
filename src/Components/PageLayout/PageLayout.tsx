import { useEffect, type ReactNode } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

import styles from "./PageLayout.module.scss";
import { SiteFooter } from "../SiteFooter/SiteFooter";
import { SiteHeader } from "../SiteHeader/SiteHeader";

/**
 * The frame of a page: colors, type, header and footer. Put sections inside
 * `Container` to line them up with the header.
 */
export function PageLayout({
  header = <SiteHeader />,
  footer = <SiteFooter />,
  children,
}: {
  header?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  const { pathname, hash, key: locationKey } = useLocation();
  const navigationType = useNavigationType();

  // Going back keeps the browser's restored position.
  useEffect(() => {
    if (navigationType !== "POP" && !hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    // Only a new page scrolls up, not a change of hash on the same page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // The browser can't do this itself on a first visit, before the page has rendered.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, locationKey]);

  return (
    <div className={styles.page}>
      {header}
      {children}
      <div className={styles.footer}>{footer}</div>
    </div>
  );
}

export function Container({
  as: Element = "div",
  className,
  children,
  ...rest
}: {
  as?: "div" | "section" | "main";
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <Element className={[styles.container, className].filter(Boolean).join(" ")} {...rest}>
      {children}
    </Element>
  );
}
