import { IconReload } from "@tabler/icons-react";

import styles from "./LoadError.module.scss";
import { Button } from "../Button/Button";

/** Says what couldn't be loaded, with a button to try again. Use `glass` on the stage. */
export function LoadError({
  message,
  onRetry,
  variant = "soft",
}: {
  message: string;
  onRetry: () => void;
  variant?: "soft" | "glass";
}) {
  return (
    <div className={styles.error} role="alert">
      <p>{message} Check your connection and try again.</p>
      <Button variant={variant} size="small" icon={<IconReload size={18} stroke={1.8} />} onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}
