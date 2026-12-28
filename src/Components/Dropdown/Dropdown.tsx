import { useRef, useState } from "react";
import { IconCheck, IconChevronDown } from "@tabler/icons-react";

import styles from "./Dropdown.module.scss";
import { useDismiss } from "../../utils/useDismiss";

export type DropdownOption = { value: string; label: string; fontFamily?: string };

/** Picks one option from a menu, e.g. a typeface shown in itself. */
export function Dropdown({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));
  const selected = options.find((option) => option.value === value) ?? options[0];

  return (
    <div
      ref={ref}
      className={styles.dropdown}
      onKeyDown={(event) => {
        // Inside a panel, Escape closes this menu first and leaves the panel open.
        if (event.key !== "Escape" || !open) return;
        event.stopPropagation();
        setOpen(false);
        buttonRef.current?.focus();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className={styles.trigger}
        aria-label={`${label}, ${selected.label}`}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span style={{ fontFamily: selected.fontFamily }}>{selected.label}</span>
        <IconChevronDown size={20} stroke={1.8} aria-hidden="true" />
      </button>
      {open && (
        <div className={styles.menu} role="group" aria-label={label}>
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={option.value === selected.value}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
                buttonRef.current?.focus();
              }}
            >
              <span style={{ fontFamily: option.fontFamily }}>{option.label}</span>
              {option.value === selected.value && <IconCheck size={20} stroke={1.8} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
