import { Link, NavLink } from "react-router-dom";

import styles from "./SiteHeader.module.scss";
import { useContinueReadingUrl } from "../../utils/useContinueReadingUrl";
import { getVisiblePosts } from "../../utils/getVisiblePosts";
import { Button } from "../Button/Button";
import { ColorModeButton } from "../ColorModeButton/ColorModeButton";
import { Wordmark } from "../Wordmark/Wordmark";

/** The top bar of every page except the hymn page, which has its own controls. */
export function SiteHeader({ quietAction = false }: { quietAction?: boolean }) {
  const continueReadingUrl = useContinueReadingUrl();
  const hasPosts = getVisiblePosts().length > 0;

  return (
    <header className={styles.header}>
      <div className={styles.contents}>
        <Wordmark />
        <nav className={styles.nav} aria-label="Main">
          <Link to="/#hymnals">Hymnals</Link>
          <Link to="/#apps">Apps</Link>
          {hasPosts && <NavLink to="/blog">Blog</NavLink>}
        </nav>
        <div className={styles.actions}>
          <ColorModeButton />
          <Button to={continueReadingUrl} size="small" variant={quietAction ? "soft" : "primary"}>
            Open hymnal
          </Button>
        </div>
      </div>
    </header>
  );
}
