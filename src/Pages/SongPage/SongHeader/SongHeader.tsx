import { IconChevronLeft, IconLayoutSidebar, IconMaximize } from "@tabler/icons-react";
import { useLocalStorage } from "@mantine/hooks";

import styles from "./SongHeader.module.scss";
import { Button } from "../../../Components/Button/Button";
import { ColorModeButton } from "../../../Components/ColorModeButton/ColorModeButton";
import { IconButton } from "../../../Components/IconButton/IconButton";
import { Wordmark } from "../../../Components/Wordmark/Wordmark";
import { PREFERRED_HYMNAL_STORAGE_KEY } from "../../../data/hymnalsConfig";
import type { ReadingSettings } from "../../../utils/useReadingSettings";
import { HymnMenu } from "../HymnMenu/HymnMenu";

export function SongHeader({
  sidebarOpen,
  onToggleSidebar,
  listOpen,
  onOpenList,
  settings,
  onPresent,
}: {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  /** On phones, the list takes the place of the hymn. */
  listOpen: boolean;
  onOpenList: () => void;
  /** Undefined when there is no hymn to read. */
  settings: ReadingSettings | undefined;
  /** Undefined while there is nothing to present. */
  onPresent: (() => void) | undefined;
}) {
  const [, setPreferredHymnal] = useLocalStorage<string>({
    key: PREFERRED_HYMNAL_STORAGE_KEY,
    defaultValue: "",
  });

  return (
    <header className={styles.header}>
      <div className={styles.contents} data-list-open={listOpen}>
        <div className={styles.start}>
          <IconButton
            className={styles.sidebarToggle}
            label={sidebarOpen ? "Hide hymn list" : "Show hymn list"}
            aria-expanded={sidebarOpen}
            aria-controls="hymns"
            onClick={onToggleSidebar}
          >
            <IconLayoutSidebar size={22} stroke={1.8} />
          </IconButton>
          {/* Without a preferred hymnal, the home page stays open instead of coming back here. */}
          <Wordmark className={styles.wordmark} onClick={() => setPreferredHymnal("")} />
          <Button
            className={styles.openList}
            variant="soft"
            size="small"
            icon={<IconChevronLeft size={20} stroke={1.8} />}
            onClick={onOpenList}
          >
            Hymns
          </Button>
        </div>
        <div className={styles.end}>
          <div className={styles.colorMode} data-in-menu={settings !== undefined}>
            <ColorModeButton />
          </div>
          {onPresent && (
            <Button
              className={styles.present}
              size="small"
              icon={<IconMaximize size={18} stroke={1.8} />}
              onClick={onPresent}
            >
              Present
            </Button>
          )}
          {settings && <HymnMenu className={styles.menu} settings={settings} />}
        </div>
      </div>
    </header>
  );
}
