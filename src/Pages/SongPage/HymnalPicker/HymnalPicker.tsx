import { useEffect, useRef, useState } from "react";
import { IconCheck, IconChevronDown } from "@tabler/icons-react";
import { useLocalStorage } from "@mantine/hooks";
import { Link, useNavigate } from "react-router-dom";

import styles from "./HymnalPicker.module.scss";
import { HymnalCover } from "../../../Components/HymnalCover/HymnalCover";
import { HymnalsStatus } from "../../../Components/HymnalsStatus/HymnalsStatus";
import { PopoverPanel } from "../../../Components/PopoverPanel/PopoverPanel";
import { SearchField } from "../../../Components/SearchField/SearchField";
import { useHymnalsConfig } from "../../../Context/HymnalsConfig";
import { describeHymnal, getSongUrl, PREFERRED_HYMNAL_STORAGE_KEY } from "../../../data/hymnalsConfig";
import { filterHymnals, sortHymnals } from "../../../utils/hymnals";
import { scrollToCenter } from "../../../utils/scrollToCenter";
import { useDismiss } from "../../../utils/useDismiss";

/** Shows the open hymnal, and switches to another at the same hymn number. */
export function HymnalPicker({ hymnalKey, hymnNumber }: { hymnalKey: string; hymnNumber: number }) {
  const navigate = useNavigate();
  const { hymnals, findHymnal } = useHymnalsConfig();
  const [, setPreferredHymnal] = useLocalStorage<string>({
    key: PREFERRED_HYMNAL_STORAGE_KEY,
    defaultValue: "",
  });
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selected = findHymnal(hymnalKey);
  const shownHymnals = filterHymnals(sortHymnals(hymnals), text);
  const getUrl = (key: string) => getSongUrl(key, hymnNumber || 1);

  useEffect(() => {
    if (!open) return;
    scrollToCenter(listRef.current?.querySelector<HTMLElement>("[aria-current=true]") ?? null, listRef.current);
    // On touch screens, focusing the field would cover the list with a keyboard.
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  const pick = (key: string) => {
    setPreferredHymnal(key);
    setOpen(false);
  };

  return (
    <div ref={ref} className={styles.picker}>
      <button
        type="button"
        className={styles.trigger}
        aria-label={`Choose a hymnal, now ${selected?.title ?? "none"}`}
        aria-expanded={open}
        onClick={() => {
          setText("");
          setOpen(!open);
        }}
      >
        <HymnalCover hymnalKey={hymnalKey} size="small" />
        <span className={styles.selected}>
          <strong>{selected?.title ?? "Hymnal"}</strong>
          <span>{selected && describeHymnal(selected)}</span>
        </span>
        <IconChevronDown className={styles.chevron} size={20} stroke={1.8} aria-hidden="true" />
      </button>

      {open && (
        <PopoverPanel label="Hymnals" className={styles.panel}>
          <div className={styles.heading}>
            <strong>Choose a hymnal</strong>
            <span>
              {text.trim() ? `${shownHymnals.length} of ${hymnals.length}` : `${hymnals.length} hymnals`}
            </span>
          </div>
          <SearchField
            inputRef={inputRef}
            className={styles.search}
            tone="card"
            label="Search hymnals"
            placeholder="Title or language"
            value={text}
            onChange={setText}
            onKeyDown={(event) => {
              if (event.key === "Enter" && text.trim() && shownHymnals.length > 0) {
                pick(shownHymnals[0].key);
                navigate(getUrl(shownHymnals[0].key));
              }
            }}
          />
          <HymnalsStatus />
          <div ref={listRef} className={styles.list}>
            {shownHymnals.map((hymnal) => {
              const isSelected = hymnal.key === selected?.key;
              return (
                <Link
                  key={hymnal.key}
                  to={getUrl(hymnal.key)}
                  aria-current={isSelected ? "true" : undefined}
                  onClick={() => pick(hymnal.key)}
                >
                  <HymnalCover hymnalKey={hymnal.key} />
                  <span>
                    <strong>{hymnal.title}</strong>
                    <span>{hymnal.language}</span>
                  </span>
                  {isSelected && <IconCheck size={20} stroke={1.8} aria-hidden="true" />}
                </Link>
              );
            })}
          </div>
          {hymnals.length > 0 && shownHymnals.length === 0 && (
            <p role="status" className={styles.empty}>
              No hymnal matches “{text.trim()}”. Try another title or language.
            </p>
          )}
        </PopoverPanel>
      )}
    </div>
  );
}
