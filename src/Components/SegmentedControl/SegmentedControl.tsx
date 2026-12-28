import type { CSSProperties, ReactNode } from "react";

import styles from "./SegmentedControl.module.scss";

export type Segment<T extends string> = { value: T; label: ReactNode; ariaLabel?: string };

/**
 * Picks one of a few options.
 * - `strong`: filled selection, for the main choice in a card
 * - `subtle`: page-colored selection, for sorting and filters
 * - `stage`: for the stage, filled with the theme's accent
 */
export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
  variant = "strong",
  accent,
}: {
  label: string;
  options: Segment<T>[];
  value: T;
  onChange: (value: T) => void;
  variant?: "strong" | "subtle" | "stage";
  accent?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`${styles.track} ${styles[variant]}`}
      style={accent ? ({ "--accent": accent } as CSSProperties) : undefined}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          aria-label={option.ariaLabel}
          title={option.ariaLabel}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
