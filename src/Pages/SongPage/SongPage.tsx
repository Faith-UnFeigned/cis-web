import { useEffect, useState } from "react";
import { useLocalStorage } from "@mantine/hooks";
import { useNavigate, useParams } from "react-router-dom";

import styles from "./SongPage.module.scss";
import {
  catalogIndexPath,
  hymnContentPath,
  isNotFoundError,
  parseHymn,
  parseHymnIndex,
} from "../../api/contentApi";
import { LoadError } from "../../Components/LoadError/LoadError";
import { Container, PageLayout } from "../../Components/PageLayout/PageLayout";
import { PresentView } from "../../Components/PresentView/PresentView";
import { SiteFooter } from "../../Components/SiteFooter/SiteFooter";
import { Skeleton } from "../../Components/Skeleton/Skeleton";
import { useHymnalsConfig } from "../../Context/HymnalsConfig";
import { getSongUrl, LAST_OPENED_HYMNAL_STORAGE_KEY, normalizeHymnalKey } from "../../data/hymnalsConfig";
import { getHymnMeta } from "../../data/pageMeta";
import { getInterfaceFont } from "../../styles/typefaces";
import { getHymnParts } from "../../utils/hymnParts";
import { useApiResource } from "../../utils/useApiResource";
import { useMissingPageMeta, usePageMeta } from "../../utils/usePageMeta";
import { useReadingSettings } from "../../utils/useReadingSettings";
import NotFound from "../NotFound/NotFound";
import { HymnBanner } from "./HymnBanner/HymnBanner";
import { HymnLyrics } from "./HymnLyrics/HymnLyrics";
import { HymnNeighbors } from "./HymnNeighbors/HymnNeighbors";
import { HymnSidebar } from "./HymnSidebar/HymnSidebar";
import { HymnTools } from "./HymnTools/HymnTools";
import { SongHeader } from "./SongHeader/SongHeader";

const SKELETON_LINES = ["62%", "55%", "60%", "50%", "58%", "64%", "52%", "60%"];

export default function SongPage() {
  const [listOpen, setListOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useLocalStorage({ key: "hymnListOpen", defaultValue: true });
  const [presenting, setPresenting] = useState(false);
  const settings = useReadingSettings();
  const navigate = useNavigate();

  const [, setLastOpenedHymn] = useLocalStorage<number>({
    key: "lastOpenedHymn",
    defaultValue: 1,
  });
  const [, setLastOpenedHymnal] = useLocalStorage<string>({
    key: LAST_OPENED_HYMNAL_STORAGE_KEY,
    defaultValue: "",
  });

  const { number, key = "" } = useParams();
  useEffect(() => {
    if (number) {
      setLastOpenedHymn(Number(number));
    }
  }, [number, setLastOpenedHymn]);

  const { findHymnal, status: hymnalsStatus, refresh: refreshHymnals } = useHymnalsConfig();
  const hymnal = findHymnal(key);
  const hymnalKey = hymnal?.key ?? normalizeHymnalKey(key);
  const knownHymnalKey = hymnal?.key;
  useEffect(() => {
    if (knownHymnalKey) {
      setLastOpenedHymnal(knownHymnalKey);
    }
  }, [knownHymnalKey, setLastOpenedHymnal]);

  const index = useApiResource(catalogIndexPath(hymnalKey), parseHymnIndex);
  const hymns = index.data;

  const selectedNumber = Number(number);
  const selectedSummary = hymns?.find((hymn) => hymn.number === selectedNumber);
  const hymnExists =
    Number.isInteger(selectedNumber) && selectedNumber > 0 && (!hymns || selectedSummary !== undefined);
  const {
    data: hymn,
    error: hymnError,
    reload: reloadHymn,
  } = useApiResource(hymnExists ? hymnContentPath(hymnalKey, selectedNumber) : null, parseHymn);
  const isHymnMissing = !hymnExists || isNotFoundError(hymnError);

  const title = hymn?.title ?? selectedSummary?.title;
  usePageMeta(hymnal && title ? getHymnMeta(hymnal, selectedNumber, title) : undefined);
  useMissingPageMeta(hymnal && isHymnMissing ? `No hymn ${number} | ${hymnal.title}` : undefined);

  const retryHymn = () => {
    reloadHymn();
    if (index.error) index.reload();
  };

  // An unknown key may be a hymnal added since the list was cached.
  useEffect(() => {
    if (!hymnal && hymnalsStatus === "cached") {
      refreshHymnals();
    }
  }, [hymnal, hymnalsStatus, refreshHymnals]);

  if ((!hymnal && hymnalsStatus === "ready") || isNotFoundError(index.error)) {
    return <NotFound />;
  }

  return (
    <PageLayout
      header={
        <SongHeader
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          listOpen={listOpen}
          onOpenList={() => setListOpen(true)}
          settings={isHymnMissing ? undefined : settings}
          onPresent={hymn || presenting ? () => setPresenting(true) : undefined}
        />
      }
      footer={<SiteFooter simple />}
    >
      <Container as="main">
        <div
          className={styles.columns}
          data-sidebar-open={sidebarOpen}
          data-list-open={listOpen}
          style={{ fontFamily: getInterfaceFont(hymnalKey) }}
        >
          <div className={styles.sidebar}>
            <HymnSidebar
              key={hymnalKey}
              hymnalKey={hymnalKey}
              hymns={hymns}
              failed={Boolean(index.error)}
              onRetry={index.reload}
              selectedNumber={selectedNumber}
              listOpen={listOpen}
              onOpenHymn={() => {
                setListOpen(false);
                window.scrollTo({ top: 0, behavior: "instant" });
              }}
            />
          </div>

          <article className={styles.hymn}>
            {isHymnMissing ? (
              <div className={styles.missing}>
                <h1>No hymn {number} here</h1>
                <p>
                  {hymnal?.title ?? "This hymnal"} has no hymn with this number. Pick another one from the list.
                </p>
              </div>
            ) : (
              <>
                <HymnBanner number={selectedNumber} title={title} hymnalTitle={hymnal?.title} />
                <HymnTools settings={settings} />
                {hymn ? (
                  <HymnLyrics parts={getHymnParts(hymn, hymnal)} hymnalKey={hymnalKey} settings={settings} />
                ) : hymnError ? (
                  <LoadError message="This hymn couldn’t be loaded." onRetry={retryHymn} />
                ) : (
                  <div className={styles.loading}>
                    <Skeleton label="Loading hymn" lines={SKELETON_LINES} height={24} />
                  </div>
                )}
              </>
            )}
            <HymnNeighbors
              hymnalKey={hymnalKey}
              previous={hymns?.filter((entry) => entry.number < selectedNumber).pop()}
              next={hymns?.find((entry) => entry.number > selectedNumber)}
            />
          </article>
        </div>
      </Container>
      {presenting && (
        <PresentView
          hymnalKey={hymnalKey}
          number={selectedNumber}
          onNumberChange={(next) => navigate(getSongUrl(hymnalKey, next), { replace: true })}
          onClose={() => setPresenting(false)}
        />
      )}
    </PageLayout>
  );
}
