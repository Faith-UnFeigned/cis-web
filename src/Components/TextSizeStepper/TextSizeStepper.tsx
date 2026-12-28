import styles from "./TextSizeStepper.module.scss";

/** Text size control: a small A, the current size, and a large A. */
export function TextSizeStepper({
  steps,
  value,
  onChange,
}: {
  /** Sizes from smallest to largest, where 1 is 100%. */
  steps: number[];
  value: number;
  onChange: (value: number) => void;
}) {
  // A saved size may fall between two steps.
  const smaller = steps.filter((step) => step < value - 0.001).pop();
  const larger = steps.find((step) => step > value + 0.001);

  return (
    <div className={styles.stepper} role="group" aria-label="Text size">
      <button
        type="button"
        aria-label="Smaller text"
        disabled={smaller === undefined}
        onClick={() => smaller !== undefined && onChange(smaller)}
      >
        <span className={styles.smallLetter} aria-hidden="true">A</span>
      </button>
      <span aria-live="polite">{Math.round(value * 100)}%</span>
      <button
        type="button"
        aria-label="Larger text"
        disabled={larger === undefined}
        onClick={() => larger !== undefined && onChange(larger)}
      >
        <span className={styles.largeLetter} aria-hidden="true">A</span>
      </button>
    </div>
  );
}
