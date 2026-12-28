import type { CSSProperties } from "react";

import styles from "./StageBackdrop.module.scss";
import type { StageTheme } from "../../styles/stageThemes";

const percent = (value: number) => `${(value * 100).toFixed(1)}%`;

/**
 * Drifting color behind the hymn of the day and the Present view. The parent
 * needs `position: relative` (or fixed) and the theme's `base` as background.
 */
export function StageBackdrop({ theme }: { theme: StageTheme }) {
  const scrim = theme.scrim.map(([position, opacity]) => `rgba(0, 0, 0, ${opacity}) ${percent(position)}`);

  return (
    <div className={styles.backdrop} aria-hidden="true">
      {theme.orbs.map(({ rgb, alpha, x, y, scale }) => (
        <span
          key={rgb}
          className={styles.orb}
          style={
            {
              left: percent(x[0]),
              top: percent(y[0]),
              width: `${scale * 200}cqmax`,
              height: `${scale * 200}cqmax`,
              background: `radial-gradient(closest-side, rgba(${rgb}, ${alpha}), rgba(${rgb}, 0))`,
              "--drift-x": `${((x[1] - x[0]) * 100).toFixed(1)}cqw`,
              "--drift-y": `${((y[1] - y[0]) * 100).toFixed(1)}cqh`,
            } as CSSProperties
          }
        />
      ))}
      {scrim.length > 0 && (
        <div className={styles.scrim} style={{ background: `linear-gradient(to bottom, ${scrim.join(", ")})` }} />
      )}
    </div>
  );
}
