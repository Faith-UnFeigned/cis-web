import { useEffect, useState } from "react";
import { IconAlignCenter, IconAlignLeft, IconAlignRight, IconLink } from "@tabler/icons-react";

import styles from "./HymnTools.module.scss";
import { Button } from "../../../Components/Button/Button";
import { Dropdown } from "../../../Components/Dropdown/Dropdown";
import { IconButton } from "../../../Components/IconButton/IconButton";
import { PanelSection, PopoverPanel } from "../../../Components/PopoverPanel/PopoverPanel";
import { SegmentedControl } from "../../../Components/SegmentedControl/SegmentedControl";
import { TextSizeStepper } from "../../../Components/TextSizeStepper/TextSizeStepper";
import { READING_TYPEFACES } from "../../../styles/typefaces";
import { useDismiss } from "../../../utils/useDismiss";
import { READING_SIZES, type ReadingSettings } from "../../../utils/useReadingSettings";

type CopyStatus = "idle" | "copied" | "failed";

const COPY_LABELS: Record<CopyStatus, string> = {
  idle: "Copy link",
  copied: "Link copied",
  failed: "Couldn’t copy",
};

/** Text format and Copy link. `floating` is the bar at the bottom of phones. */
export function HymnTools({ settings, floating = false }: { settings: ReadingSettings; floating?: boolean }) {
  const [open, setOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));

  useEffect(() => {
    if (copyStatus === "idle") return;
    const timeoutId = window.setTimeout(() => setCopyStatus("idle"), 2500);
    return () => window.clearTimeout(timeoutId);
  }, [copyStatus]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin + window.location.pathname);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  const letters = (
    <span className={styles.letters} aria-hidden="true">
      A<small>a</small>
    </span>
  );
  const toggle = { "aria-expanded": open, onClick: () => setOpen(!open) };

  return (
    <div className={floating ? styles.floating : styles.tools}>
      <div ref={ref} className={styles.format}>
        {floating ? (
          <IconButton label="Text format" {...toggle}>
            {letters}
          </IconButton>
        ) : (
          <Button variant="soft" icon={letters} {...toggle}>
            Text format
          </Button>
        )}
        {open && (
          <PopoverPanel label="Text format" className={styles.panel}>
            <PanelSection title="Typeface">
              <Dropdown
                label="Typeface"
                value={settings.typefaceId}
                onChange={settings.setTypefaceId}
                options={READING_TYPEFACES.map(({ id, name, family }) => ({
                  value: id,
                  label: name,
                  fontFamily: family,
                }))}
              />
            </PanelSection>
            <PanelSection title="Text size">
              <TextSizeStepper steps={READING_SIZES} value={settings.size} onChange={settings.setSize} />
            </PanelSection>
            <PanelSection title="Alignment">
              <SegmentedControl
                label="Alignment"
                value={settings.alignment}
                onChange={settings.setAlignment}
                options={[
                  { value: "left", label: <IconAlignLeft size={22} stroke={1.8} />, ariaLabel: "Left" },
                  { value: "center", label: <IconAlignCenter size={22} stroke={1.8} />, ariaLabel: "Center" },
                  { value: "right", label: <IconAlignRight size={22} stroke={1.8} />, ariaLabel: "Right" },
                ]}
              />
            </PanelSection>
          </PopoverPanel>
        )}
      </div>
      {floating ? (
        <IconButton label={COPY_LABELS[copyStatus]} onClick={copyLink}>
          <IconLink size={20} stroke={1.8} />
        </IconButton>
      ) : (
        <Button variant="soft" icon={<IconLink size={18} stroke={1.8} />} onClick={copyLink}>
          {COPY_LABELS[copyStatus]}
        </Button>
      )}
      <span className={styles.status} role="status">
        {copyStatus !== "idle" && COPY_LABELS[copyStatus]}
      </span>
    </div>
  );
}
