import styles from "./TextFormatIcon.module.scss";

/** "Aa", the icon of the text options. */
export function TextFormatIcon() {
  return (
    <span className={styles.icon} aria-hidden="true">
      A<small>a</small>
    </span>
  );
}
