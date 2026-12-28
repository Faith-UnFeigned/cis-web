import type { InputHTMLAttributes, Ref } from "react";
import { IconSearch, IconX } from "@tabler/icons-react";

import styles from "./SearchField.module.scss";

export function SearchField({
  label,
  value,
  onChange,
  tone = "raised",
  inputRef,
  className,
  ...input
}: {
  /** Read by screen readers; the placeholder is only a hint. */
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** Use `card` where the field sits on a raised panel. */
  tone?: "raised" | "card";
  inputRef?: Ref<HTMLInputElement>;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) {
  return (
    <label className={[styles.field, styles[tone], className].filter(Boolean).join(" ")}>
      <IconSearch size={20} stroke={1.8} aria-hidden="true" />
      <input
        type="text"
        enterKeyHint="search"
        autoComplete="off"
        maxLength={256}
        {...input}
        ref={inputRef}
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button type="button" aria-label="Clear search" onClick={() => onChange("")}>
          <IconX size={18} stroke={1.8} />
        </button>
      )}
    </label>
  );
}
