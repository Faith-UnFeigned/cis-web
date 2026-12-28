import { useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import styles from "./HymnSearch.module.scss";
import { catalogIndexPath, parseHymnIndex } from "../../../api/contentApi";
import { Button } from "../../../Components/Button/Button";
import { SearchField } from "../../../Components/SearchField/SearchField";
import { useHymnalsConfig } from "../../../Context/HymnalsConfig";
import { DEFAULT_HYMNAL_KEY, getSongUrl } from "../../../data/hymnalsConfig";
import { formatHymnTitle } from "../../../utils/formatHymnTitle";
import type { HymnSearchResult, HymnSummary } from "../../../utils/types";
import { useApiResource } from "../../../utils/useApiResource";
import { useDismiss } from "../../../utils/useDismiss";
import { useHymnMatches } from "../../../utils/useHymnMatches";

const MAX_RESULTS = 6;
const NO_HYMNS: HymnSummary[] = [];

/** Finds a hymn in the default hymnal and opens it. */
export function HymnSearch() {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));

  const hymnalTitle = useHymnalsConfig().findHymnal(DEFAULT_HYMNAL_KEY)?.title ?? "the hymnal";
  const index = useApiResource(catalogIndexPath(DEFAULT_HYMNAL_KEY), parseHymnIndex);
  const { titleMatches, lyricsMatches, status, isEmpty } = useHymnMatches(
    DEFAULT_HYMNAL_KEY,
    index.data ?? NO_HYMNS,
    text,
  );
  const results: HymnSearchResult[] = text.trim() ? [...titleMatches, ...lyricsMatches].slice(0, MAX_RESULTS) : [];

  const openFirstResult = (event: FormEvent) => {
    event.preventDefault();
    if (results.length > 0) {
      navigate(getSongUrl(DEFAULT_HYMNAL_KEY, results[0].number));
    } else {
      inputRef.current?.focus();
    }
  };

  return (
    <div ref={ref} className={styles.search}>
      <form onSubmit={openFirstResult} role="search">
        <SearchField
          inputRef={inputRef}
          className={styles.field}
          label={`Search ${hymnalTitle}`}
          placeholder="Number, title, or lyric"
          value={text}
          onChange={(value) => {
            setText(value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
        />
        <Button type="submit" className={styles.submit}>
          Search
        </Button>
      </form>
      {open && text.trim() && (
        <div className={styles.results} aria-live="polite">
          {results.map((hymn) => (
            <Link key={hymn.number} to={getSongUrl(DEFAULT_HYMNAL_KEY, hymn.number)}>
              <span className={styles.number}>{hymn.number}</span>
              <span>
                {formatHymnTitle(hymn.title)}
                {hymn.excerpt && <small>{hymn.excerpt}</small>}
              </span>
            </Link>
          ))}
          {results.length === 0 && (
            <p>
              {index.error || status === "failed"
                ? "The hymns couldn’t be searched. Check your connection and try again."
                : isEmpty && index.data
                  ? `Nothing found in ${hymnalTitle}. Try a number or a line you remember.`
                  : "Searching…"}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
