import { useState } from "react";
import { IconLink } from "@tabler/icons-react";

import styles from "./HymnTools.module.scss";
import { Button } from "../../../Components/Button/Button";
import { PopoverPanel } from "../../../Components/PopoverPanel/PopoverPanel";
import { TextFormatIcon } from "../../../Components/TextFormatIcon/TextFormatIcon";
import { useCopyLink } from "../../../utils/useCopyLink";
import { useDismiss } from "../../../utils/useDismiss";
import type { ReadingSettings } from "../../../utils/useReadingSettings";
import { TextFormatOptions } from "../TextFormatOptions/TextFormatOptions";

/** Text format and Copy link, above the lyrics. Phones have them in `HymnMenu`. */
export function HymnTools({ settings }: { settings: ReadingSettings }) {
  const [open, setOpen] = useState(false);
  const { status, label, copyLink } = useCopyLink();
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));

  return (
    <div className={styles.tools}>
      <div ref={ref} className={styles.format}>
        <Button variant="soft" icon={<TextFormatIcon />} aria-expanded={open} onClick={() => setOpen(!open)}>
          Text format
        </Button>
        {open && (
          <PopoverPanel label="Text format" className={styles.panel}>
            <TextFormatOptions settings={settings} />
          </PopoverPanel>
        )}
      </div>
      <Button variant="soft" icon={<IconLink size={18} stroke={1.8} />} onClick={copyLink}>
        {label}
      </Button>
      <span className={styles.status} role="status">
        {status !== "idle" && label}
      </span>
    </div>
  );
}
