import { IconCheck, IconX } from "@tabler/icons-react";

import styles from "./ThemePicker.module.scss";
import { STAGE_THEMES, type StageTheme } from "../../styles/stageThemes";
import { IconButton } from "../IconButton/IconButton";

/** Picks the background, with a preview of each. */
export function ThemePicker({
  value,
  onChange,
  onClose,
  fontFamily,
}: {
  value: StageTheme["id"];
  onChange: (id: StageTheme["id"]) => void;
  onClose: () => void;
  /** The typeface of the lyrics, for the previews. */
  fontFamily: string;
}) {
  return (
    <div className={styles.picker} role="group" aria-label="Background style" data-panel>
      <div className={styles.heading}>
        <div>
          <strong>Background style</strong>
          <p>Fluid ambient worship backdrop &amp; chorus accent.</p>
        </div>
        <IconButton label="Close background style" variant="glass" onClick={onClose}>
          <IconX size={20} stroke={1.8} />
        </IconButton>
      </div>
      <div className={styles.themes}>
        {STAGE_THEMES.map(({ id, title, description, preview, accent }) => (
          <button key={id} type="button" aria-pressed={id === value} onClick={() => onChange(id)}>
            <span className={styles.preview} aria-hidden="true" style={{ background: preview, color: accent, fontFamily }}>
              Aa
              {id === value && (
                <span className={styles.check}>
                  <IconCheck size={16} stroke={2.4} />
                </span>
              )}
            </span>
            <strong>{title}</strong>
            <span className={styles.description}>{description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
