import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

import styles from "./VerseDots.module.scss";
import { getStageLabel, type HymnPart } from "../../utils/hymnParts";
import { IconButton } from "../IconButton/IconButton";

/** A dot for each verse and chorus, between the previous and next buttons. */
export function VerseDots({
  parts,
  position,
  onChange,
}: {
  parts: HymnPart[];
  position: number;
  onChange: (position: number) => void;
}) {
  return (
    <>
      <IconButton
        label="Previous verse"
        variant="glass"
        disabled={position === 0}
        onClick={() => onChange(position - 1)}
      >
        <IconChevronLeft size={20} stroke={1.8} />
      </IconButton>
      <div className={styles.dots} role="group" aria-label="Verses and choruses">
        {parts.map((part, index) => {
          const label = getStageLabel(part);
          return (
            <button
              key={index}
              type="button"
              title={label ?? undefined}
              aria-label={`${label ?? "Verse"}, ${index + 1} of ${parts.length}`}
              aria-current={index === position ? "true" : undefined}
              onClick={() => onChange(index)}
            >
              <span />
            </button>
          );
        })}
      </div>
      <IconButton
        label="Next verse"
        variant="glass"
        disabled={position === parts.length - 1}
        onClick={() => onChange(position + 1)}
      >
        <IconChevronRight size={20} stroke={1.8} />
      </IconButton>
    </>
  );
}
