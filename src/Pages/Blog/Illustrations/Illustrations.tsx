import { IconChevronLeft, IconChevronRight, IconSearch } from "@tabler/icons-react";
import type { ReactNode } from "react";

import styles from "./Illustrations.module.scss";
import { DotArt } from "../../../Components/DotArt/DotArt";
import { HymnalCover } from "../../../Components/HymnalCover/HymnalCover";
import { StageBackdrop } from "../../../Components/StageBackdrop/StageBackdrop";
import { STAGE_THEMES, type StageTheme } from "../../../styles/stageThemes";

/** The frame of a drawing inside a post. Decorative, so the text around it must say the same. */
function Illustration({ className, children }: { className: string; children: ReactNode }) {
  return (
    <div aria-hidden="true" className={styles.illustration}>
      <DotArt name="waves" className={styles.dots} />
      <div className={className}>{children}</div>
    </div>
  );
}

const HYMNS_32 = [
  { hymnalKey: "english", title: "The Lord’s Our Rock", hymnal: "Christ In Song · English" },
  { hymnalKey: "shona", title: "Chidziwiro Munguva Yechampupuri", hymnal: "Kristu MuNzwiyo · Shona" },
  { hymnalKey: "ndebele", title: "Isiphephelo Ngesikhati Sesiphepho", hymnal: "UKrestu Esihlabelelweni · Ndebele/IsiZulu" },
  { hymnalKey: "swahili", title: "Ninao Wimbo Mzuri", hymnal: "Nyimbo Za Kristo · Swahili" },
];

/** One number, found in several hymnals. */
export function SearchIllustration() {
  return (
    <Illustration className={styles.search}>
      <div className={styles.field}>
        <IconSearch size={20} stroke={1.8} />
        32
        <span className={styles.caret} />
      </div>
      <div className={styles.results}>
        {HYMNS_32.map(({ hymnalKey, title, hymnal }) => (
          <div key={hymnalKey}>
            <HymnalCover hymnalKey={hymnalKey} size="tiny" />
            <span>
              <strong>
                <Number32 /> {title}
              </strong>
              <small>{hymnal}</small>
            </span>
          </div>
        ))}
      </div>
    </Illustration>
  );
}

const Number32 = () => <span className={styles.number}>32</span>;

function Screen({ theme, children }: { theme: StageTheme; children?: ReactNode }) {
  return (
    <div className={styles.screen} style={{ background: theme.base }}>
      <StageBackdrop theme={theme} />
      {children}
    </div>
  );
}

/** A verse on a large screen, with the other two backgrounds behind it. */
export function PresentIllustration() {
  const [pine, slate, black] = STAGE_THEMES;
  return (
    <Illustration className={styles.present}>
      <Screen theme={slate} />
      <Screen theme={black} />
      <Screen theme={pine}>
        <div className={styles.verse}>
          <small>Verse 1</small>
          <p>
            The Lord’s our rock, in him we hide,
            <br />A shelter in the time of storm
            <br />
            Secure whatever may betide,
            <br />A shelter in the time of storm
          </p>
        </div>
        <div className={styles.verseDots} style={{ color: pine.accent }}>
          <IconChevronLeft stroke={1.8} />
          <span>
            {Array.from({ length: 8 }, (_, index) => (
              <i key={index} />
            ))}
          </span>
          <IconChevronRight stroke={1.8} />
        </div>
      </Screen>
      <span className={styles.stand} />
    </Illustration>
  );
}

/** A hymn's link in a chat, with its preview. */
export function ShareIllustration() {
  return (
    <Illustration className={styles.share}>
      <p className={styles.message}>Let’s sing this one!</p>
      <div className={styles.preview}>
        <div>
          <DotArt name="staff" className={styles.dots} />
          <Number32 />
          <strong>The Lord’s Our Rock</strong>
          <small>Christ In Song</small>
        </div>
        <small>christinsong.app/songs/english/32</small>
      </div>
    </Illustration>
  );
}
