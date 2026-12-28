import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type TouchEvent } from "react";
import { createPortal } from "react-dom";
import { IconChevronDown, IconEyeOff, IconPalette, IconX } from "@tabler/icons-react";

import styles from "./PresentView.module.scss";
import { GoToHymn } from "./GoToHymn";
import { ThemePicker } from "./ThemePicker";
import { VerseDots } from "./VerseDots";
import { catalogIndexPath, hymnContentPath, parseHymn, parseHymnIndex } from "../../api/contentApi";
import { useHymnalsConfig } from "../../Context/HymnalsConfig";
import { findTypeface, getInterfaceFont, STAGE_TYPEFACES } from "../../styles/typefaces";
import { formatHymnTitle } from "../../utils/formatHymnTitle";
import { getHymnParts, getTextFit } from "../../utils/hymnParts";
import type { Hymn } from "../../utils/types";
import { useApiResource } from "../../utils/useApiResource";
import { useBrowserFullscreen } from "../../utils/useBrowserFullscreen";
import { useCoverPage } from "../../utils/useCoverPage";
import { STAGE_SIZES, useStageText } from "../../utils/useStageText";
import { useStageTheme } from "../../utils/useStageTheme";
import { Button } from "../Button/Button";
import { Dropdown } from "../Dropdown/Dropdown";
import { IconButton } from "../IconButton/IconButton";
import { LoadError } from "../LoadError/LoadError";
import { PanelSection, PopoverPanel } from "../PopoverPanel/PopoverPanel";
import { StageBackdrop } from "../StageBackdrop/StageBackdrop";
import { TextFormatIcon } from "../TextFormatIcon/TextFormatIcon";
import { TextSizeStepper } from "../TextSizeStepper/TextSizeStepper";

type Panel = "hymn" | "theme" | "text";

/** How long the hint about bringing the controls back stays up. */
const TIP_MS = 2600;
/** A finger has to move this far, and mostly sideways, to change verse. */
const SWIPE_PX = 50;
/** The longest hymn number that can be typed. */
const MAX_DIGITS = 4;
/** Leaving full screen this soon after Escape is the same key press. */
const SAME_PRESS_MS = 500;
/** Makes room for the theme picker, so that the lyrics stay in view. */
const THEME_PICKER_TEXT_SCALE = 0.78;

const isInside = (target: EventTarget | null, selector: string) =>
  target instanceof Element && target.closest(selector) !== null;

/**
 * Shows a hymn full screen, one verse at a time. Mount it to start presenting.
 * Arrow keys, Page Up and Down, space and swipes change verse; digits go to
 * another hymn; H hides the controls; Escape goes back one step.
 */
export function PresentView({
  hymnalKey,
  number,
  initialPosition = 0,
  onNumberChange,
  onClose,
}: {
  hymnalKey: string;
  number: number;
  /** The verse or chorus to start on. */
  initialPosition?: number;
  onNumberChange: (number: number) => void;
  onClose: () => void;
}) {
  const [theme, setTheme] = useStageTheme();
  const text = useStageText();
  const typeface = findTypeface(STAGE_TYPEFACES, text.typefaceId, hymnalKey);

  const hymnal = useHymnalsConfig().findHymnal(hymnalKey);
  const hymns = useApiResource(catalogIndexPath(hymnalKey), parseHymnIndex).data;
  const { data: loadedHymn, error, reload } = useApiResource(hymnContentPath(hymnalKey, number), parseHymn);

  // The last hymn stays up until the next one has loaded.
  const [shownHymn, setShownHymn] = useState<Hymn | null>(loadedHymn);
  const [position, setPosition] = useState(initialPosition);
  if (loadedHymn && loadedHymn !== shownHymn) {
    if (shownHymn && shownHymn.number !== loadedHymn.number) setPosition(0);
    setShownHymn(loadedHymn);
  }

  const heading = error ? hymns?.find((hymn) => hymn.number === number) : shownHymn;
  const parts = shownHymn && !error ? getHymnParts(shownHymn, hymnal) : [];
  const part = parts[Math.min(position, parts.length - 1)];
  const goTo = (next: number) => {
    if (next >= 0 && next < parts.length) setPosition(next);
  };

  const [panel, setPanel] = useState<Panel | null>(null);
  const [digits, setDigits] = useState("");
  const changeDigits = (value: string) => setDigits(value.replace(/\D/g, "").slice(0, MAX_DIGITS));
  const [controlsHidden, setControlsHidden] = useState(false);
  const [tipShown, setTipShown] = useState(false);

  const stageRef = useRef<HTMLElement>(null);
  const lyricsRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef({ x: 0, y: 0 });
  const lastEscapeAt = useRef(0);

  const focusStage = () => stageRef.current?.focus({ preventScroll: true });
  const closePanel = () => {
    setPanel(null);
    setDigits("");
    focusStage();
  };
  const togglePanel = (name: Panel) => {
    setDigits("");
    setPanel(panel === name ? null : name);
  };
  const showControls = () => setControlsHidden(false);
  const hideControls = () => {
    closePanel();
    setControlsHidden(true);
    setTipShown(true);
  };
  const goBack = () => {
    if (panel) closePanel();
    else if (controlsHidden) showControls();
    else onClose();
  };

  const canGo = hymns?.some((hymn) => hymn.number === Number(digits)) ?? false;
  const goToHymn = () => {
    if (!canGo) return;
    if (Number(digits) === number) setPosition(0);
    onNumberChange(Number(digits));
    closePanel();
  };

  useCoverPage(stageRef);
  useBrowserFullscreen(() => {
    if (Date.now() - lastEscapeAt.current > SAME_PRESS_MS) goBack();
  });

  useEffect(() => {
    if (!tipShown) return;
    const timeoutId = window.setTimeout(() => setTipShown(false), TIP_MS);
    return () => window.clearTimeout(timeoutId);
  }, [tipShown]);

  useEffect(() => {
    lyricsRef.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [part?.lines]);

  const onKeyDown = (event: KeyboardEvent) => {
    const { key, target } = event;
    if (key === "Escape") {
      event.preventDefault();
      lastEscapeAt.current = Date.now();
      goBack();
      return;
    }
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    const inInput = isInside(target, "input");
    if (/^[0-9]$/.test(key) && !inInput) {
      event.preventDefault();
      setPanel("hymn");
      changeDigits(panel === "hymn" ? digits + key : key);
      return;
    }
    if (panel === "hymn") {
      if (key === "Enter" && !isInside(target, "button")) {
        event.preventDefault();
        goToHymn();
      } else if (key === "Backspace" && !inInput) {
        setDigits(digits.slice(0, -1));
      }
    }
    if (isInside(target, "[data-panel]")) return;

    if (key === "ArrowRight" || key === "PageDown" || (key === " " && !isInside(target, "button"))) {
      event.preventDefault();
      goTo(position + 1);
    } else if (key === "ArrowLeft" || key === "PageUp") {
      event.preventDefault();
      goTo(position - 1);
    } else if (key.toLowerCase() === "h") {
      if (controlsHidden) showControls();
      else hideControls();
    }
  };

  // On the window, so that keys work wherever the focus is.
  const onKeyDownRef = useRef(onKeyDown);
  onKeyDownRef.current = onKeyDown;
  useEffect(() => {
    const listener = (event: KeyboardEvent) => onKeyDownRef.current(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  const onClick = (event: MouseEvent) => {
    if (controlsHidden) showControls();
    else if (panel && !isInside(event.target, "[data-panel], [data-controls]")) closePanel();
  };

  const onTouchStart = ({ touches }: TouchEvent) => {
    touchStart.current = { x: touches[0].clientX, y: touches[0].clientY };
  };
  const onTouchEnd = ({ target, changedTouches }: TouchEvent) => {
    const x = changedTouches[0].clientX - touchStart.current.x;
    const y = changedTouches[0].clientY - touchStart.current.y;
    if (Math.abs(x) < SWIPE_PX || Math.abs(x) < 2 * Math.abs(y) || isInside(target, "[data-panel]")) return;
    goTo(position + (x < 0 ? 1 : -1));
  };

  const textScale = typeface.scale * text.size * (panel === "theme" ? THEME_PICKER_TEXT_SCALE : 1);

  return createPortal(
    <section
      ref={stageRef}
      className={styles.stage}
      role="dialog"
      aria-modal="true"
      aria-label="Presenting this hymn"
      tabIndex={-1}
      data-theme="dark"
      data-controls-hidden={controlsHidden}
      style={{ "--accent": theme.accent, background: theme.base } as CSSProperties}
      onClick={onClick}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <StageBackdrop theme={theme} />

      <div className={`${styles.top} ${styles.controls}`} data-controls>
        <div className={styles.heading} style={{ fontFamily: getInterfaceFont(hymnalKey) }}>
          <button
            type="button"
            className={styles.hymn}
            title="Go to another hymn"
            aria-label={`Hymn ${heading?.number ?? number}${heading ? `, ${formatHymnTitle(heading.title)}` : ""}. Go to another hymn`}
            aria-expanded={panel === "hymn"}
            onClick={() => togglePanel("hymn")}
          >
            <span className={styles.number}>
              {heading?.number ?? number}
              <IconChevronDown size={18} stroke={1.8} />
            </span>
            <span className={styles.titles}>
              <strong>{heading && formatHymnTitle(heading.title)}</strong>
              <span>{hymnal?.title}</span>
            </span>
          </button>
        </div>
        <Button
          variant="glass"
          size="small"
          iconOnlyOnPhone
          icon={<IconPalette size={20} stroke={1.8} />}
          aria-label="Theme"
          aria-expanded={panel === "theme"}
          onClick={() => togglePanel("theme")}
        >
          Theme
        </Button>
        <div className={styles.text}>
          <Button
            variant="glass"
            size="small"
            iconOnlyOnPhone
            icon={<TextFormatIcon />}
            aria-label="Text options"
            aria-expanded={panel === "text"}
            onClick={() => togglePanel("text")}
          >
            Text
          </Button>
          {panel === "text" && (
            <div data-panel>
              <PopoverPanel label="Text options" className={styles.textPanel}>
                <PanelSection title="Typeface">
                  <Dropdown
                    label="Typeface"
                    value={text.typefaceId}
                    onChange={text.setTypefaceId}
                    options={STAGE_TYPEFACES.map(({ id, name, family }) => ({
                      value: id,
                      label: name,
                      fontFamily: family,
                    }))}
                  />
                </PanelSection>
                <PanelSection title="Text size">
                  <TextSizeStepper steps={STAGE_SIZES} value={text.size} onChange={text.setSize} />
                </PanelSection>
              </PopoverPanel>
            </div>
          )}
        </div>
        <Button
          variant="glass"
          size="small"
          iconOnlyOnPhone
          icon={<IconEyeOff size={20} stroke={1.8} />}
          aria-label="Hide controls"
          onClick={(event) => {
            // Otherwise the same click brings them back.
            event.stopPropagation();
            hideControls();
          }}
        >
          Hide controls
        </Button>
        <IconButton label="Close" variant="glass" onClick={onClose}>
          <IconX size={20} stroke={1.8} />
        </IconButton>
      </div>

      <div ref={lyricsRef} className={styles.lyrics} aria-live="polite" aria-busy={!part && !error}>
        {part && (
          <div data-refrain={part.isRefrain}>
            <p className={`${styles.label} ${styles.controls}`}>{part.label ?? "\u00a0"}</p>
            <div
              className={`${styles.lines} ${styles[getTextFit(part.lines)]}`}
              style={
                {
                  "--scale": textScale.toFixed(3),
                  fontFamily: typeface.family,
                  fontWeight: typeface.weight,
                  lineHeight: typeface.lineHeight,
                  letterSpacing: typeface.letterSpacing,
                } as CSSProperties
              }
            >
              {part.lines.map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          </div>
        )}
        {error !== null && (
          <div className={styles.error}>
            <LoadError variant="glass" message="This hymn couldn’t be loaded." onRetry={reload} />
          </div>
        )}
      </div>

      {panel === "theme" && (
        <ThemePicker value={theme.id} onChange={setTheme} onClose={closePanel} fontFamily={typeface.family} />
      )}
      {panel === "hymn" && (
        <GoToHymn
          digits={digits}
          onDigitsChange={changeDigits}
          hymns={hymns}
          hymnalKey={hymnalKey}
          canGo={canGo}
          onGo={goToHymn}
          onClose={closePanel}
        />
      )}

      {parts.length > 0 && (
        <div className={`${styles.bottom} ${styles.controls}`} data-controls>
          <VerseDots parts={parts} position={position} onChange={goTo} />
        </div>
      )}

      {controlsHidden && tipShown && (
        <p className={styles.tip} role="status">
          Tap anywhere to bring the controls back
        </p>
      )}
    </section>,
    document.body,
  );
}
