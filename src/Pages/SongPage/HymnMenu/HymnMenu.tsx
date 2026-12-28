import { useEffect, useRef, useState } from "react";
import { IconCheck, IconChevronLeft, IconChevronRight, IconDots, IconLink, IconMoon, IconSun } from "@tabler/icons-react";

import styles from "./HymnMenu.module.scss";
import { IconButton } from "../../../Components/IconButton/IconButton";
import { PopoverPanel } from "../../../Components/PopoverPanel/PopoverPanel";
import { TextFormatIcon } from "../../../Components/TextFormatIcon/TextFormatIcon";
import { useColorMode } from "../../../Context/ColorMode";
import { useCopyLink } from "../../../utils/useCopyLink";
import { useDismiss } from "../../../utils/useDismiss";
import type { ReadingSettings } from "../../../utils/useReadingSettings";
import { TextFormatOptions } from "../TextFormatOptions/TextFormatOptions";

type View = "closed" | "actions" | "format";

/** The "more" button on phones: text format, copy link, and light or dark mode. */
export function HymnMenu({ settings, className }: { settings: ReadingSettings; className?: string }) {
  const [view, setView] = useState<View>("closed");
  const isOpen = view !== "closed";
  const ref = useDismiss<HTMLDivElement>(isOpen, () => setView("closed"));
  const backRef = useRef<HTMLButtonElement>(null);
  const { status, label, copyLink } = useCopyLink();
  const { colorMode, toggleColorMode } = useColorMode();
  const isDark = colorMode === "dark";

  // The row that was pressed is gone, so keep the keyboard inside the panel.
  useEffect(() => {
    if (view === "format") backRef.current?.focus();
  }, [view]);

  return (
    <div ref={ref} className={[styles.menu, className].filter(Boolean).join(" ")}>
      <IconButton label="More options" aria-expanded={isOpen} onClick={() => setView(isOpen ? "closed" : "actions")}>
        <IconDots size={22} stroke={1.8} />
      </IconButton>
      {view === "actions" && (
        <PopoverPanel label="More options" className={`${styles.panel} ${styles.actions}`}>
          <button type="button" onClick={() => setView("format")}>
            <TextFormatIcon />
            <span>Text format</span>
            <IconChevronRight size={18} stroke={1.8} aria-hidden="true" />
          </button>
          <button type="button" onClick={copyLink}>
            {status === "copied" ? (
              <IconCheck size={20} stroke={1.8} aria-hidden="true" />
            ) : (
              <IconLink size={20} stroke={1.8} aria-hidden="true" />
            )}
            <span aria-live="polite">{label}</span>
          </button>
          <button type="button" onClick={toggleColorMode}>
            {isDark ? (
              <IconSun size={20} stroke={1.8} aria-hidden="true" />
            ) : (
              <IconMoon size={20} stroke={1.8} aria-hidden="true" />
            )}
            <span>{isDark ? "Light mode" : "Dark mode"}</span>
          </button>
        </PopoverPanel>
      )}
      {view === "format" && (
        <PopoverPanel label="Text format" className={styles.panel}>
          <button ref={backRef} type="button" className={styles.back} onClick={() => setView("actions")}>
            <IconChevronLeft size={20} stroke={1.8} aria-hidden="true" />
            <span>Text format</span>
          </button>
          <TextFormatOptions settings={settings} />
        </PopoverPanel>
      )}
    </div>
  );
}
