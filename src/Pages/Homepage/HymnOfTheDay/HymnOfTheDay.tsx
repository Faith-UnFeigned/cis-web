import { useState, type CSSProperties } from "react";
import { IconChevronLeft, IconChevronRight, IconMaximize } from "@tabler/icons-react";
import { Link } from "react-router-dom";

import styles from "./HymnOfTheDay.module.scss";
import { useHymnOfTheDay } from "./useHymnOfTheDay";
import { Button } from "../../../Components/Button/Button";
import { DotArt } from "../../../Components/DotArt/DotArt";
import { IconButton } from "../../../Components/IconButton/IconButton";
import { LoadError } from "../../../Components/LoadError/LoadError";
import { PresentView } from "../../../Components/PresentView/PresentView";
import { SegmentedControl } from "../../../Components/SegmentedControl/SegmentedControl";
import { StageBackdrop } from "../../../Components/StageBackdrop/StageBackdrop";
import { useColorMode } from "../../../Context/ColorMode";
import { useHymnalsConfig } from "../../../Context/HymnalsConfig";
import { getSongUrl, HYMN_OF_THE_DAY_HYMNAL_KEY } from "../../../data/hymnalsConfig";
import { STAGE_THEMES } from "../../../styles/stageThemes";
import { formatHymnTitle } from "../../../utils/formatHymnTitle";
import { getHymnParts, getTextFit } from "../../../utils/hymnParts";
import { useStageTheme } from "../../../utils/useStageTheme";

/** More dots than this don't fit beside the arrows on a phone. */
const MAX_DOTS = 10;

export function HymnOfTheDay() {
  const { colorMode } = useColorMode();
  const [theme, setTheme] = useStageTheme();
  const { hymn, failed, retry } = useHymnOfTheDay(HYMN_OF_THE_DAY_HYMNAL_KEY);
  const hymnal = useHymnalsConfig().findHymnal(HYMN_OF_THE_DAY_HYMNAL_KEY);
  const [position, setPosition] = useState(0);
  const [presentedNumber, setPresentedNumber] = useState<number | null>(null);

  const parts = hymn ? getHymnParts(hymn, hymnal) : [];
  const part = parts[position];

  return (
    <div
      className={styles.frame}
      style={
        {
          "--accent": theme.accent,
          "--dots": theme.dots[colorMode],
          "--glow": theme.glow,
          "--edge": theme.edge,
          "--base": theme.base,
        } as CSSProperties
      }
    >
      <DotArt name="frame" className={styles.dots} />
      <section className={styles.stage} aria-label="Hymn of the day" aria-busy={!hymn && !failed}>
        <StageBackdrop theme={theme} />

        <div className={styles.top}>
          <div className={styles.heading}>
            <p className={styles.label}>Hymn of the day</p>
            {hymn && (
              <>
                <Link className={styles.title} to={getSongUrl(HYMN_OF_THE_DAY_HYMNAL_KEY, hymn.number)}>
                  {hymn.number} · {formatHymnTitle(hymn.title)}
                </Link>
                <p className={styles.hymnal}>{hymnal?.title}</p>
              </>
            )}
          </div>
          <SegmentedControl
            label="Background"
            variant="stage"
            accent={theme.accent}
            value={theme.id}
            onChange={setTheme}
            options={STAGE_THEMES.map(({ id, name }) => ({ value: id, label: name }))}
          />
        </div>

        {part ? (
          <div className={styles.lyrics} aria-live="polite">
            {part.label && <span className={styles.part}>{part.label}</span>}
            <div className={styles[getTextFit(part.lines)]}>
              {part.lines.map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          </div>
        ) : (
          failed && <LoadError variant="glass" message="The hymn of the day couldn’t be loaded." onRetry={retry} />
        )}

        <div className={styles.controls}>
          {hymn && (
            <Button
              variant="glass"
              size="small"
              icon={<IconMaximize size={18} stroke={1.8} />}
              onClick={() => setPresentedNumber(hymn.number)}
            >
              Full screen
            </Button>
          )}
          {parts.length > 0 && (
            <div className={styles.verses}>
              <IconButton
                label="Previous verse"
                variant="glass"
                disabled={position === 0}
                onClick={() => setPosition(position - 1)}
              >
                <IconChevronLeft size={20} stroke={1.8} />
              </IconButton>
              {parts.length <= MAX_DOTS && (
                <span className={styles.position} role="img" aria-label={`${position + 1} of ${parts.length}`}>
                  {parts.map((_, index) => (
                    <span key={index} data-active={index === position} />
                  ))}
                </span>
              )}
              <IconButton
                label="Next verse"
                variant="glass"
                disabled={position === parts.length - 1}
                onClick={() => setPosition(position + 1)}
              >
                <IconChevronRight size={20} stroke={1.8} />
              </IconButton>
            </div>
          )}
        </div>
      </section>

      {presentedNumber !== null && (
        <PresentView
          hymnalKey={HYMN_OF_THE_DAY_HYMNAL_KEY}
          number={presentedNumber}
          initialPosition={position}
          onNumberChange={setPresentedNumber}
          onClose={() => setPresentedNumber(null)}
        />
      )}
    </div>
  );
}
