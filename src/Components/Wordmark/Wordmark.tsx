import { Link } from "react-router-dom";

import styles from "./Wordmark.module.scss";

/** App icon and name, linking home. */
export function Wordmark({ onClick, className }: { onClick?: () => void; className?: string }) {
  return (
    <Link to="/" onClick={onClick} className={[styles.wordmark, className].filter(Boolean).join(" ")}>
      <img src="/icons/app-icon-96.png" alt="" width={40} height={40} />
      <span>Christ in Song</span>
    </Link>
  );
}
