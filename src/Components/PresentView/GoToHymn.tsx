import { useEffect, useRef } from "react";
import { IconBackspace, IconX } from "@tabler/icons-react";

import styles from "./GoToHymn.module.scss";
import { useHymnalsConfig } from "../../Context/HymnalsConfig";
import { getInterfaceFont } from "../../styles/typefaces";
import { formatHymnTitle } from "../../utils/formatHymnTitle";
import type { HymnSummary } from "../../utils/types";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

/** Goes to another hymn of the same hymnal by number. Touch screens get a number pad. */
export function GoToHymn({
  digits,
  onDigitsChange,
  hymns,
  hymnalKey,
  canGo,
  onGo,
  onClose,
}: {
  digits: string;
  onDigitsChange: (digits: string) => void;
  hymns: HymnSummary[] | null;
  hymnalKey: string;
  /** Whether the hymnal has a hymn with this number. */
  canGo: boolean;
  onGo: () => void;
  onClose: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => inputRef.current?.focus({ preventScroll: true }), []);

  const hymnalTitle = useHymnalsConfig().findHymnal(hymnalKey)?.title ?? "this hymnal";
  const number = Number(digits);

  const getMessage = () => {
    if (!hymns) return "Loading the list of hymns…";
    if (!digits) return `${hymnalTitle}, ${hymns[0]?.number} to ${hymns[hymns.length - 1]?.number}`;
    const match = hymns.find((hymn) => hymn.number === number);
    return match ? formatHymnTitle(match.title) : `No hymn ${number} in ${hymnalTitle}`;
  };

  return (
    <div className={styles.panel} role="group" aria-label="Go to hymn" data-panel>
      <div className={styles.entry}>
        {/* The number pad below replaces the keyboard of a touch screen. */}
        <input
          ref={inputRef}
          type="text"
          inputMode="none"
          autoComplete="off"
          aria-label="Hymn number"
          placeholder="No."
          value={digits}
          onChange={(event) => onDigitsChange(event.target.value)}
        />
        <Button className={styles.go} size="large" disabled={!canGo} onClick={onGo}>
          Go
        </Button>
        <IconButton className={styles.cancel} label="Cancel" variant="glass" onClick={onClose}>
          <IconX size={20} stroke={1.8} />
        </IconButton>
      </div>
      <p
        className={styles.message}
        role="status"
        data-match={canGo}
        style={{ fontFamily: getInterfaceFont(hymnalKey) }}
      >
        {getMessage()}
      </p>
      <div className={styles.pad}>
        {KEYS.map((key) => (
          <button key={key} type="button" onClick={() => onDigitsChange(digits + key)}>
            {key}
          </button>
        ))}
        <button type="button" aria-label="Delete" onClick={() => onDigitsChange(digits.slice(0, -1))}>
          <IconBackspace size={24} stroke={1.8} />
        </button>
        <button type="button" onClick={() => onDigitsChange(`${digits}0`)}>
          0
        </button>
        <button type="button" className={styles.padGo} disabled={!canGo} onClick={onGo}>
          Go
        </button>
      </div>
    </div>
  );
}
