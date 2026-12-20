import { useEffect, useState } from "react";
import { AppShell } from "@mantine/core";
import { useDisclosure, useLocalStorage } from "@mantine/hooks";
import { useParams } from "react-router-dom";

import { AppHeader } from "./AppHeader/AppHeader";
import {
  catalogIndexPath,
  hymnContentPath,
  isNotFoundError,
  parseHymn,
  parseHymnIndex,
} from "../../api/contentApi";
import { LoadError } from "../../Components/LoadError/LoadError";
import { MobileAppBanner } from "../../Components/MobileAppBanner/MobileAppBanner";
import { useHymnalsConfig } from "../../Context/HymnalsConfig";
import { normalizeHymnalKey } from "../../data/hymnalsConfig";
import NotFound from "../NotFound/NotFound";
import { prefetchResource, useApiResource } from "../../utils/useApiResource";
import HymnPreview from "./HymnPreview/HymnPreview";
import FloatingButtons from "./FloatingButtons/FloatingButtons";
import { HymnList } from "./HymnList/HymnList";
import { PresentationMode } from "./PresentationMode/PresentationMode";
import { HymnListSkeleton } from "./SongPageSkeletons";

const PREFETCH_DELAY_MS = 300;

export default function SongPage() {
  const [drawerOpened, { toggle, close }] = useDisclosure();
  const [presenting, setPresenting] = useState(false);
  const [textSize, setTextSize] = useLocalStorage({
    key: "textSize",
    defaultValue: 1.2,
    deserialize: (value) => Number(value),
  });

  const [, setLastOpenedHymn] = useLocalStorage<number>({
    key: "lastOpenedHymn",
    defaultValue: 1,
  });

  const { number, key = "" } = useParams();
  useEffect(() => {
    if (number) {
      setLastOpenedHymn(Number(number));
    }
  }, [number, setLastOpenedHymn]);

  const { findHymnal, status: hymnalsStatus, refresh: refreshHymnals } = useHymnalsConfig();
  const hymnal = findHymnal(key);
  // Hymns can be loaded without waiting for the list of hymnals.
  const hymnalKey = hymnal?.key ?? normalizeHymnalKey(key);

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

  const previousNumber = hymns?.filter((entry) => entry.number < selectedNumber).pop()?.number;
  const nextNumber = hymns?.find((entry) => entry.number > selectedNumber)?.number;

  useEffect(() => {
    document.body.scrollIntoView({ behavior: "smooth" });
  }, [number]);

  // An unknown key may be a hymnal added since the list was cached.
  useEffect(() => {
    if (!hymnal && hymnalsStatus === "cached") {
      refreshHymnals();
    }
  }, [hymnal, hymnalsStatus, refreshHymnals]);

  // Load the neighbouring hymns ahead, so stepping through a hymnal is instant.
  const isHymnLoaded = hymn !== null;
  useEffect(() => {
    if (!isHymnLoaded) return;
    const timeoutId = window.setTimeout(() => {
      for (const neighbour of [nextNumber, previousNumber]) {
        if (neighbour !== undefined) {
          prefetchResource(hymnContentPath(hymnalKey, neighbour), parseHymn);
        }
      }
    }, PREFETCH_DELAY_MS);
    return () => window.clearTimeout(timeoutId);
  }, [isHymnLoaded, hymnalKey, nextNumber, previousNumber]);

  if ((!hymnal && hymnalsStatus === "ready") || isNotFoundError(index.error)) {
    return <NotFound />;
  }

  return (
    <>
      <AppShell
        header={{ height: 60 }}
        navbar={{
          width: 300,
          breakpoint: "sm",
          collapsed: { mobile: !drawerOpened },
        }}
        padding="md"
      >
        <AppHeader
          drawerOpened={drawerOpened}
          toggle={toggle}
          selectedItem={selectedNumber}
          previousNumber={previousNumber}
          nextNumber={nextNumber}
        />
        <AppShell.Navbar p="md" style={{ overflow: "scroll" }}>
          {hymns ? (
            <HymnList
              key={hymnalKey}
              hymnalKey={hymnalKey}
              list={hymns}
              selectedItem={selectedNumber}
              handleItemClick={() => close()}
            />
          ) : index.error ? (
            <LoadError message="The list of hymns couldn’t be loaded." onRetry={index.reload} />
          ) : (
            <HymnListSkeleton />
          )}
        </AppShell.Navbar>
        <AppShell.Main>
          <MobileAppBanner variant="embedded" />
          <HymnPreview
            hymn={hymn}
            title={hymn?.title ?? selectedSummary?.title}
            status={isHymnMissing ? "missing" : hymnError ? "failed" : "loading"}
            onRetry={reloadHymn}
            textSize={textSize}
          />
          <FloatingButtons
            textSize={textSize}
            setTextSize={setTextSize}
            togglePresentationMode={() => setPresenting((value) => hymn !== null && !value)}
          />
        </AppShell.Main>
      </AppShell>
      {hymn && (
        <PresentationMode
          selectedHymn={hymn}
          presenting={presenting}
          setPresenting={setPresenting}
        />
      )}
    </>
  );
}
