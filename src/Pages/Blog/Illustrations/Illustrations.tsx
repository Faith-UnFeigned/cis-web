import {
  IconArrowUp,
  IconChevronLeft,
  IconChevronRight,
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
  IconSearch,
} from "@tabler/icons-react";
import type { ReactNode } from "react";

import styles from "./Illustrations.module.scss";
import { useSteps } from "./useSteps";
import { DotArt } from "../../../Components/DotArt/DotArt";
import { HymnalCover } from "../../../Components/HymnalCover/HymnalCover";
import { IconButton } from "../../../Components/IconButton/IconButton";
import { StageBackdrop } from "../../../Components/StageBackdrop/StageBackdrop";
import { STAGE_THEMES } from "../../../styles/stageThemes";

/**
 * The frame of a moving drawing inside a post, with a button that pauses it. The drawing
 * is decorative, so the text around it must say the same.
 */
function Illustration({
  className,
  animation: { ref, step, isPlaying, toggle },
  children,
}: {
  className: string;
  animation: ReturnType<typeof useSteps>;
  children: ReactNode;
}) {
  return (
    <div ref={ref} className={styles.illustration} data-step={step} data-playing={isPlaying}>
      <DotArt name="waves" className={styles.dots} />
      <div aria-hidden="true" className={className}>
        {children}
      </div>
      <IconButton label={isPlaying ? "Pause animation" : "Play animation"} className={styles.toggle} onClick={toggle}>
        {isPlaying ? <IconPlayerPauseFilled size={14} /> : <IconPlayerPlayFilled size={14} />}
      </IconButton>
    </div>
  );
}

const HYMNS_32 = [
  { hymnalKey: "english", title: "The Lord’s Our Rock", hymnal: "Christ In Song · English" },
  { hymnalKey: "shona", title: "Chidziwiro Munguva Yechampupuri", hymnal: "Kristu MuNzwiyo · Shona" },
  { hymnalKey: "ndebele", title: "Isiphephelo Ngesikhati Sesiphepho", hymnal: "UKrestu Esihlabelelweni · Ndebele/IsiZulu" },
  { hymnalKey: "swahili", title: "Ninao Wimbo Mzuri", hymnal: "Nyimbo Za Kristo · Swahili" },
];

const TYPED = ["", "3", "32", "32"];
const SEARCH_STEPS = [1300, 350, 450, 4400];

/** Someone types a number, and it is found in several hymnals. */
export function SearchIllustration() {
  const animation = useSteps(SEARCH_STEPS, 3);
  const typed = TYPED[animation.step];

  return (
    <Illustration className={styles.search} animation={animation}>
      <div className={styles.field}>
        <IconSearch size={20} stroke={1.8} />
        <span>
          {typed}
          <span className={styles.caret} />
        </span>
        {!typed && <span className={styles.placeholder}>Number, title, or lyric</span>}
      </div>
      <div className={styles.results} data-shown={animation.step === 3}>
        {HYMNS_32.map(({ hymnalKey, title, hymnal }) => (
          <div key={hymnalKey}>
            <HymnalCover hymnalKey={hymnalKey} size="tiny" />
            <span>
              <strong>
                <span className={styles.number}>32</span> {title}
              </strong>
              <small>{hymnal}</small>
            </span>
          </div>
        ))}
      </div>
    </Illustration>
  );
}

const VERSES = [
  {
    label: "Verse 1",
    lines: [
      "The Lord’s our rock, in him we hide,",
      "A shelter in the time of storm",
      "Secure whatever may betide,",
      "A shelter in the time of storm",
    ],
  },
  {
    label: "Chorus",
    lines: [
      "Mighty rock in a weary land,",
      "Cooling shade on the burning sand,",
      "Faithful guide for the pilgrim band,",
      "A shelter in the time of storm.",
    ],
  },
  {
    label: "Verse 2",
    lines: [
      "A shade by day, defence by night,",
      "A shelter in the time of storm;",
      "No fears alarm, no foes affright,",
      "A shelter in the time of storm.",
    ],
  },
];

/** Verse and theme at each step, by their places in `VERSES` and `STAGE_THEMES`. */
const SLIDES = [
  { verse: 0, theme: 0 },
  { verse: 1, theme: 0 },
  { verse: 1, theme: 1 },
  { verse: 2, theme: 1 },
  { verse: 2, theme: 2 },
];
const PRESENT_STEPS = [2600, 2200, 2400, 2200, 2400];

/** A hymn on a large screen, going to the next verse and to the other backgrounds. */
export function PresentIllustration() {
  const animation = useSteps(PRESENT_STEPS, 0);
  const slide = SLIDES[animation.step];
  const { accent } = STAGE_THEMES[slide.theme];

  return (
    <Illustration className={styles.present} animation={animation}>
      <div className={styles.screens}>
        {STAGE_THEMES.map((theme, index) => (
          <div
            key={theme.id}
            className={styles.screen}
            data-place={["front", "left", "right"][(index - slide.theme + 3) % 3]}
            style={{ background: theme.base }}
          >
            <StageBackdrop theme={theme} />
          </div>
        ))}
        <div className={styles.stage}>
          {VERSES.map(({ label, lines }, index) => {
            const isChorus = label === "Chorus";
            return (
              <div
                key={label}
                className={styles.verse}
                data-shown={index === slide.verse}
                style={isChorus ? { color: accent, fontStyle: "italic" } : undefined}
              >
                <small>{label}</small>
                {lines.map((line, lineIndex) => (
                  <p key={lineIndex}>{line}</p>
                ))}
              </div>
            );
          })}
          <div className={styles.verseDots} style={{ color: accent }}>
            <IconChevronLeft stroke={1.8} style={{ opacity: slide.verse === 0 ? 0.4 : 1 }} />
            <span>
              {Array.from({ length: 8 }, (_, index) => (
                <i key={index} data-current={index === slide.verse} />
              ))}
            </span>
            <IconChevronRight stroke={1.8} />
          </div>
        </div>
      </div>
      <span className={styles.stand} />
    </Illustration>
  );
}

const LINK = "christinsong.app/songs/english/32";
const LINK_STEPS = [1000, 1100, 700, 4200];

/** Someone pastes a hymn's link in a chat, and its preview appears. */
export function LinkPreviewIllustration() {
  const animation = useSteps(LINK_STEPS, 3);
  const isPasted = animation.step === 1;
  const isSent = animation.step > 1;

  return (
    <Illustration className={styles.chat} animation={animation}>
      <div className={styles.message} data-shown={isSent} data-preview={animation.step === 3}>
        <div className={styles.preview}>
          <div>
            <DotArt name="staff" className={styles.dots} />
            <span className={styles.number}>32</span>
            <strong>The Lord’s Our Rock</strong>
            <small>Christ In Song</small>
          </div>
        </div>
        <small>{LINK}</small>
      </div>
      <div className={styles.composer} data-filled={isPasted}>
        {isPasted ? <span className={styles.pasted}>{LINK}</span> : <span className={styles.placeholder}>Message</span>}
        <span className={styles.send}>
          <IconArrowUp size={18} stroke={2.2} />
        </span>
      </div>
    </Illustration>
  );
}
