import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useLocalStorage } from "@mantine/hooks";
import { Link, useNavigate } from "react-router-dom";

import styles from "./HymnSidebar.module.scss";
import { Button } from "../../../Components/Button/Button";
import { LoadError } from "../../../Components/LoadError/LoadError";
import { SearchField } from "../../../Components/SearchField/SearchField";
import { SegmentedControl } from "../../../Components/SegmentedControl/SegmentedControl";
import { Skeleton } from "../../../Components/Skeleton/Skeleton";
import { getSongUrl } from "../../../data/hymnalsConfig";
import { formatHymnTitle } from "../../../utils/formatHymnTitle";
import { scrollToCenter } from "../../../utils/scrollToCenter";
import type { HymnSearchResult, HymnSummary } from "../../../utils/types";
import { useHymnMatches } from "../../../utils/useHymnMatches";
import { HymnalPicker } from "../HymnalPicker/HymnalPicker";

type SortOrder = "number" | "alphabetically";

/**
 * This RegEx is used to extract the text in a hymn's title, since the
 * titles in the various hymnal files are written in differing formats
 */
const TITLE_REGEX = /^\s*\d*\.?:?\s*-?\s*’?‘?'?"?“?¿?¡?(.+)$/;

const getSortableTitle = ({ title }: HymnSummary) => TITLE_REGEX.exec(title)?.[1] ?? title;

const NO_HYMNS: HymnSummary[] = [];
const SKELETON_LINES = Array.from({ length: 12 }, () => "85%");

export function HymnSidebar({
  hymnalKey,
  hymns,
  failed,
  onRetry,
  selectedNumber,
  listOpen,
  onOpenHymn,
}: {
  hymnalKey: string;
  hymns: HymnSummary[] | null;
  failed: boolean;
  onRetry: () => void;
  selectedNumber: number;
  /** On phones, the list takes the place of the hymn. */
  listOpen: boolean;
  onOpenHymn: () => void;
}) {
  const navigate = useNavigate();
  const listRef = useRef<HTMLElement>(null);
  const [text, setText] = useState("");
  const [sortOrder, setSortOrder] = useLocalStorage<SortOrder>({
    key: "hymnListSortOrder",
    defaultValue: "number",
  });

  const { titleMatches, lyricsMatches, status, hasMore, loadMore, isEmpty } = useHymnMatches(
    hymnalKey,
    hymns ?? NO_HYMNS,
    text,
  );
  const listed = useMemo(
    () =>
      sortOrder === "alphabetically"
        ? [...titleMatches].sort((a, b) => (getSortableTitle(a) > getSortableTitle(b) ? 1 : -1))
        : titleMatches,
    [sortOrder, titleMatches],
  );

  const isLoaded = hymns !== null;
  useEffect(() => {
    const row = listRef.current?.querySelector<HTMLElement>("[aria-current=page]") ?? null;
    if (listOpen) {
      row?.scrollIntoView({ behavior: "instant", block: "center" });
    } else {
      scrollToCenter(row, listRef.current);
    }
  }, [selectedNumber, isLoaded, sortOrder, listOpen]);

  const openFirstMatch = (event: KeyboardEvent) => {
    const first = [...titleMatches, ...lyricsMatches][0];
    if (event.key !== "Enter" || !text.trim() || !first) return;
    navigate(getSongUrl(hymnalKey, first.number));
    onOpenHymn();
  };

  const renderRow = (hymn: HymnSearchResult) => (
    <Link
      key={hymn.number}
      className={styles.row}
      to={getSongUrl(hymnalKey, hymn.number)}
      aria-current={hymn.number === selectedNumber ? "page" : undefined}
      onClick={onOpenHymn}
    >
      <span className={styles.number}>{hymn.number}</span>
      <span>
        {formatHymnTitle(hymn.title)}
        {hymn.excerpt && <small>{hymn.excerpt}</small>}
      </span>
    </Link>
  );

  return (
    <aside className={styles.sidebar} id="hymns" aria-label="Hymns">
      <div className={styles.controls}>
        <HymnalPicker hymnalKey={hymnalKey} hymnNumber={selectedNumber} />
        <SearchField
          label="Search this hymnal"
          placeholder="Number, title, or lyric"
          value={text}
          onChange={setText}
          onKeyDown={openFirstMatch}
        />
        <SegmentedControl
          label="Sort hymns"
          variant="subtle"
          value={sortOrder}
          onChange={setSortOrder}
          options={[
            { value: "number", label: "By number" },
            { value: "alphabetically", label: "A to Z" },
          ]}
        />
      </div>

      <nav ref={listRef} className={styles.list} aria-label="Hymn list">
        {!hymns && failed && <LoadError message="The list of hymns couldn’t be loaded." onRetry={onRetry} />}
        {!hymns && !failed && (
          <div className={styles.loading}>
            <Skeleton label="Loading hymns" lines={SKELETON_LINES} />
          </div>
        )}
        {hymns && (
          <>
            {listed.map(renderRow)}
            {lyricsMatches.length > 0 && <p className={styles.note}>Found in lyrics</p>}
            {lyricsMatches.map(renderRow)}
            {status === "loading" && <p className={styles.note}>Searching lyrics…</p>}
            {status === "failed" && <LoadError message="The lyrics couldn’t be searched." onRetry={loadMore} />}
            {status === "done" && hasMore && lyricsMatches.length > 0 && (
              <Button variant="soft" size="small" fullWidth onClick={loadMore}>
                Show more
              </Button>
            )}
            {isEmpty && <p className={styles.note}>No hymns found. Try a number or a line you remember.</p>}
          </>
        )}
      </nav>
    </aside>
  );
}
