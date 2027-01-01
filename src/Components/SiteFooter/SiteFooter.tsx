import { IconBrandInstagram, IconBrandThreads, IconBrandX, IconHeart } from "@tabler/icons-react";
import { Link } from "react-router-dom";

import styles from "./SiteFooter.module.scss";
import { SOCIAL_URLS } from "../../data/links";
import { getVisiblePosts } from "../../utils/getVisiblePosts";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";

const SOCIAL_LINKS = [
  { label: "X", href: SOCIAL_URLS.x, Icon: IconBrandX },
  { label: "Threads", href: SOCIAL_URLS.threads, Icon: IconBrandThreads },
  { label: "Instagram", href: SOCIAL_URLS.instagram, Icon: IconBrandInstagram },
];

/** `simple` leaves only the copyright and the Support button. */
export function SiteFooter({ simple = false }: { simple?: boolean }) {
  const hasPosts = getVisiblePosts().length > 0;

  return (
    <footer className={styles.footer}>
      <div className={styles.contents}>
        <p className={styles.copyright}>
          <strong>Christ in Song</strong> · © {new Date().getFullYear()} Faith Unfeigned
        </p>
        <div className={styles.links}>
          {!simple && (
            <>
              <div className={styles.social}>
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <IconButton key={label} label={label} href={href} variant="plain" target="_blank" rel="noopener noreferrer">
                    <Icon size={19} stroke={1.8} />
                  </IconButton>
                ))}
              </div>
              {hasPosts && <Link to="/blog">Blog</Link>}
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms">Terms of Use</Link>
            </>
          )}
          <Button to="/support" icon={<IconHeart size={18} stroke={1.8} />}>
            Support
          </Button>
        </div>
      </div>
    </footer>
  );
}
