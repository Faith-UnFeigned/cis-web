import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import styles from "./HymnSearch.module.scss";
import { Button } from "../../../Components/Button/Button";
import { HymnalCover } from "../../../Components/HymnalCover/HymnalCover";
import { SearchField } from "../../../Components/SearchField/SearchField";
import { useHymnalsConfig } from "../../../Context/HymnalsConfig";
import { getSongUrl } from "../../../data/hymnalsConfig";
import { getInterfaceFont } from "../../../styles/typefaces";
import { formatHymnTitle } from "../../../utils/formatHymnTitle";
import type { HymnSearchResult } from "../../../utils/types";
import { useAllHymns, type CatalogHymn } from "../../../utils/useAllHymns";
import { useDismiss } from "../../../utils/useDismiss";
import { ALL_HYMNALS, useHymnMatches } from "../../../utils/useHymnMatches";

const RESULTS_PER_PAGE = 20;

/** Finds a hymn in any hymnal and opens it. */
export function HymnSearch() {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [limit, setLimit] = useState(RESULTS_PER_PAGE);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));

  const { findHymnal } = useHymnalsConfig();
  const { hymns, status: titlesStatus } = useAllHymns(open);
  const { titleMatches, lyricsMatches, status, hasMore, loadMore, isEmpty } = useHymnMatches(ALL_HYMNALS, hymns, text);

  const matches = useMemo(
    () => (text.trim() ? [...titleMatches, ...lyricsMatches.filter(hasCatalog)] : []),
    [text, titleMatches, lyricsMatches],
  );
  const results: (CatalogHymn & HymnSearchResult)[] = matches.slice(0, limit);

  // Fetches lyrics only as far as the list has room for them.
  const needsMore = open && status === "done" && hasMore && matches.length < limit;
  useEffect(() => {
    if (needsMore) loadMore();
  }, [needsMore, loadMore]);

  const openFirstResult = (event: FormEvent) => {
    event.preventDefault();
    inputRef.current?.focus();
    setIsSubmitted(text.trim() !== "");
  };

  // Hymnals arrive in any order, so wait for them all to know which hymn is first.
  const firstResult = results.at(0);
  const isSettled =
    (titlesStatus === "done" || titlesStatus === "failed") && (titleMatches.length > 0 || status !== "loading");
  useEffect(() => {
    if (!isSubmitted || !isSettled) return;
    setIsSubmitted(false);
    if (firstResult) navigate(getSongUrl(firstResult.catalog, firstResult.number));
  }, [isSubmitted, isSettled, firstResult, navigate]);

  const getMessage = () => {
    if (titlesStatus === "failed" || status === "failed") {
      return "The hymns couldn’t be searched. Check your connection and try again.";
    }
    return isEmpty && titlesStatus === "done"
      ? "Nothing found in any hymnal. Try a number or a line you remember."
      : "Searching…";
  };

  return (
    <div ref={ref} className={styles.search}>
      <form onSubmit={openFirstResult} role="search">
        <SearchField
          inputRef={inputRef}
          className={styles.field}
          label="Search all hymnals"
          placeholder="Number, title, or lyric"
          value={text}
          onChange={(value) => {
            setText(value);
            setLimit(RESULTS_PER_PAGE);
            setIsSubmitted(false);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
        />
        <Button type="submit" className={styles.submit}>
          Search
        </Button>
      </form>
      {open && text.trim() && (
        <div className={styles.results} role="group" aria-label="Search results">
          {results.map(({ catalog, number, title, excerpt }) => {
            const hymnal = findHymnal(catalog);
            return (
              <Link
                key={`${catalog}/${number}`}
                to={getSongUrl(catalog, number)}
                style={{ fontFamily: getInterfaceFont(catalog) }}
              >
                <HymnalCover hymnalKey={catalog} size="tiny" />
                <span>
                  <span className={styles.number}>{number}</span> {formatHymnTitle(title)}
                  {excerpt && <small>{excerpt}</small>}
                  <small>
                    {hymnal?.title ?? catalog}
                    {hymnal && ` · ${hymnal.language}`}
                  </small>
                </span>
              </Link>
            );
          })}
          {results.length === 0 && <p role="status">{getMessage()}</p>}
          {(matches.length > limit || (results.length > 0 && hasMore)) && (
            <Button
              className={styles.more}
              variant="soft"
              size="small"
              fullWidth
              onClick={() => setLimit(limit + RESULTS_PER_PAGE)}
            >
              Show more
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

const hasCatalog = (hymn: HymnSearchResult): hymn is CatalogHymn & HymnSearchResult => hymn.catalog !== undefined;
