import { useState, type CSSProperties } from "react";
import { IconMaximize } from "@tabler/icons-react";
import { Link } from "react-router-dom";

import styles from "./HymnOfTheDay.module.scss";
import { useHymnOfTheDay } from "./useHymnOfTheDay";
import { Button } from "../../../Components/Button/Button";
import { DotArt } from "../../../Components/DotArt/DotArt";
import { LoadError } from "../../../Components/LoadError/LoadError";
import { PresentView } from "../../../Components/PresentView/PresentView";
import { SegmentedControl } from "../../../Components/SegmentedControl/SegmentedControl";
import { StageBackdrop } from "../../../Components/StageBackdrop/StageBackdrop";
import { StageLyrics } from "../../../Components/StageLyrics/StageLyrics";
import { VerseDots } from "../../../Components/VerseDots/VerseDots";
import { useColorMode } from "../../../Context/ColorMode";
import { useHymnalsConfig } from "../../../Context/HymnalsConfig";
import { getSongUrl, HYMN_OF_THE_DAY_HYMNAL_KEY } from "../../../data/hymnalsConfig";
import { STAGE_THEMES } from "../../../styles/stageThemes";
import { formatHymnTitle } from "../../../utils/formatHymnTitle";
import { getHymnParts } from "../../../utils/hymnParts";
import { useStageTheme } from "../../../utils/useStageTheme";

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
          <div aria-live="polite">
            <StageLyrics part={part} hymnalKey={HYMN_OF_THE_DAY_HYMNAL_KEY} fit="card" />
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
              Present
            </Button>
          )}
          {parts.length > 0 && (
            <div className={styles.verses}>
              <VerseDots parts={parts} position={position} onChange={setPosition} />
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
