import { useEffect, useState } from "react";
import { IconDeviceMobile, IconDeviceDesktop } from "@tabler/icons-react";
import { useDocumentTitle, useLocalStorage } from "@mantine/hooks";
import { Navigate, useLocation } from "react-router-dom";

import styles from "./Homepage.module.scss";
import { Button } from "../../Components/Button/Button";
import { DotArt } from "../../Components/DotArt/DotArt";
import { HymnalsStatus } from "../../Components/HymnalsStatus/HymnalsStatus";
import { HymnalTile } from "../../Components/HymnalTile/HymnalTile";
import { Container, PageLayout } from "../../Components/PageLayout/PageLayout";
import { Quiet } from "../../Components/Quiet/Quiet";
import { useHymnalsConfig } from "../../Context/HymnalsConfig";
import { FEATURED_HYMNAL_KEYS, getSongUrl, PREFERRED_HYMNAL_STORAGE_KEY } from "../../data/hymnalsConfig";
import { ANDROID_PLAY_STORE_URL, IOS_APP_STORE_URL } from "../../utils/mobileAppBanner";
import type { HymnalConfig } from "../../utils/types";
import { HymnOfTheDay } from "./HymnOfTheDay/HymnOfTheDay";
import { HymnSearch } from "./HymnSearch/HymnSearch";

const APPS = [
  { name: "iOS", url: IOS_APP_STORE_URL, Icon: IconDeviceMobile },
  { name: "Android", url: ANDROID_PLAY_STORE_URL, Icon: IconDeviceMobile },
  { name: "tvOS", url: IOS_APP_STORE_URL, Icon: IconDeviceDesktop },
  { name: "Android TV", url: ANDROID_PLAY_STORE_URL, Icon: IconDeviceDesktop },
];

/** Links to these sections show the home page even after a hymnal was picked. */
const SECTION_HASHES = ["#hymnals", "#apps"];

function sortHymnals(hymnals: HymnalConfig[]): HymnalConfig[] {
  const rank = ({ key }: HymnalConfig) => {
    const position = FEATURED_HYMNAL_KEYS.indexOf(key);
    return position === -1 ? FEATURED_HYMNAL_KEYS.length : position;
  };
  return [...hymnals].sort((a, b) => rank(a) - rank(b) || (a.title < b.title ? -1 : 1));
}

export function Homepage() {
  useDocumentTitle("Christ in Song on the Web");

  const { hash, key: locationKey } = useLocation();
  const [preferredHymnal, setPreferredHymnal] = useLocalStorage<string>({
    key: PREFERRED_HYMNAL_STORAGE_KEY,
    defaultValue: "",
  });
  const [lastOpenedHymn] = useLocalStorage<number>({
    key: "lastOpenedHymn",
    defaultValue: 1,
  });
  const { hymnals, findHymnal } = useHymnalsConfig();
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (SECTION_HASHES.includes(hash)) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, locationKey]);

  const savedHymnal = findHymnal(preferredHymnal);
  if (savedHymnal && !SECTION_HASHES.includes(hash)) {
    return <Navigate replace to={getSongUrl(savedHymnal.key, lastOpenedHymn)} />;
  }

  const sortedHymnals = sortHymnals(hymnals);
  const shownHymnals = showAll ? sortedHymnals : sortedHymnals.slice(0, FEATURED_HYMNAL_KEYS.length);

  return (
    <PageLayout>
      <main>
        <section className={styles.hero}>
          <DotArt name="stars" className={styles.stars} />
          <Container className={styles.heroContents}>
            <div className={styles.intro}>
              <h1>
                Sing together <Quiet block>in spirit and truth.</Quiet>
              </h1>
              <p>
                Explore a collection of Seventh‑day Adventist hymnals for worship, devotion, and congregational
                singing.
              </p>
              <HymnSearch />
            </div>
            <HymnOfTheDay />
          </Container>
        </section>

        <Container as="section" id="hymnals" className={styles.hymnals}>
          <div className={styles.sectionHeading}>
            <h2>Pick a hymnal</h2>
            {hymnals.length > 0 && <span>{hymnals.length} hymnals</span>}
          </div>
          <HymnalsStatus />
          <div className={styles.shelf}>
            {shownHymnals.map((hymnal) => (
              <HymnalTile key={hymnal.key} hymnal={hymnal} onPick={setPreferredHymnal} />
            ))}
          </div>
          {sortedHymnals.length > FEATURED_HYMNAL_KEYS.length && (
            <Button
              variant="soft"
              className={styles.showAll}
              aria-expanded={showAll}
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "Show fewer" : `Show all ${hymnals.length} hymnals`}
            </Button>
          )}
        </Container>

        <Container as="section" id="apps" className={styles.apps}>
          <div>
            <h2>Available on</h2>
            <div className={styles.appLinks}>
              {APPS.map(({ name, url, Icon }) => (
                <Button
                  key={name}
                  variant="soft"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  icon={<Icon size={19} stroke={1.8} />}
                >
                  {name}
                </Button>
              ))}
            </div>
          </div>
        </Container>

        <section className={styles.thanks}>
          <p>
            Christ in Song is made possible by volunteers who contribute hymnals, transcribe lyrics, and carefully
            proofread hymns.{" "}
            <Quiet>We’re grateful to everyone who helps preserve this collection for worshippers around the world.</Quiet>
          </p>
          <DotArt name="waves" className={styles.waves} />
        </section>
      </main>
    </PageLayout>
  );
}
