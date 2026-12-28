import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";

import styles from "./LegalPage.module.scss";
import { PAGES } from "../../data/pageMeta";
import { usePageMeta } from "../../utils/usePageMeta";
import { Container, PageLayout } from "../PageLayout/PageLayout";

export interface LegalSection {
  /** Used in links to this section, so don't change it once it's live. */
  id: string;
  title: string;
  content: ReactNode;
}

/** The layout of the Privacy Policy and the Terms of Use. */
export function LegalPage({
  page,
  effectiveDate,
  introduction,
  sections,
  showContents = false,
}: {
  page: (typeof PAGES)["privacyPolicy" | "terms"];
  effectiveDate: string;
  introduction: ReactNode;
  sections: LegalSection[];
  /** Lists the sections beside the text. Not shown up to 900px. */
  showContents?: boolean;
}) {
  usePageMeta(page);

  return (
    <PageLayout>
      <Container as="main" className={styles.page}>
        <div className={styles.side}>
          <h1>{page.heading}</h1>
          <p>Effective {effectiveDate}</p>
          <nav className={styles.switch} aria-label="Legal pages">
            <NavLink to="/privacy-policy">Privacy Policy</NavLink>
            <NavLink to="/terms">Terms of Use</NavLink>
          </nav>
          {showContents && (
            <nav className={styles.contents} aria-label="On this page">
              {sections.map((section) => (
                <a key={section.id} href={`#${section.id}`}>
                  {section.title}
                </a>
              ))}
            </nav>
          )}
        </div>
        <article className={styles.text}>
          {introduction}
          {sections.map((section) => (
            <section key={section.id}>
              <h2 id={section.id}>{section.title}</h2>
              {section.content}
            </section>
          ))}
        </article>
      </Container>
    </PageLayout>
  );
}
