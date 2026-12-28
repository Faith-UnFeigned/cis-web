import { useEffect, useState } from "react";
import {
  IconBrandAppstore,
  IconBrandGooglePlay,
  IconX,
} from "@tabler/icons-react";

import styles from "./MobileAppBanner.module.scss";
import {
  BANNER_DISMISS_EVENT,
  BANNER_DISMISS_STORAGE_KEY,
  detectMobileAppBannerPlatform,
  dismissMobileAppBanner,
  getMobileAppStoreConfig,
  isMobileAppBannerDismissed,
} from "../../utils/mobileAppBanner";

export function MobileAppBanner() {
  const [platform] = useState(() => detectMobileAppBannerPlatform());
  const [dismissed, setDismissed] = useState(() =>
    isMobileAppBannerDismissed(),
  );

  useEffect(() => {
    if (!platform || dismissed) {
      return;
    }

    const syncDismissedState = () => {
      if (isMobileAppBannerDismissed()) {
        setDismissed(true);
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === BANNER_DISMISS_STORAGE_KEY) {
        syncDismissedState();
      }
    };

    window.addEventListener(BANNER_DISMISS_EVENT, syncDismissedState);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener(BANNER_DISMISS_EVENT, syncDismissedState);
      window.removeEventListener("storage", handleStorage);
    };
  }, [platform, dismissed]);

  if (!platform || dismissed) {
    return null;
  }

  const store = getMobileAppStoreConfig(platform);
  const StoreIcon =
    platform === "android" ? IconBrandGooglePlay : IconBrandAppstore;

  const handleDismiss = () => {
    dismissMobileAppBanner();
    setDismissed(true);
  };

  return (
    <aside
      className={styles.banner} aria-label="Mobile app promotion"
    >
      <div className={styles.inner}>
        <button
          type="button"
          className={styles.dismissButton}
          onClick={handleDismiss}
          aria-label="Dismiss app banner"
        >
          <IconX size={18} stroke={2} aria-hidden="true" />
        </button>

        <div className={styles.brand}>
          <span className={styles.appIcon} aria-hidden="true">
            <img src="/icons/app-icon-96.png" alt="" width={36} height={36} />
          </span>

          <div className={styles.copy}>
            <span className={styles.title}>{store.appName}</span>
            <span className={styles.subtitle}>
              <StoreIcon
                size={13}
                stroke={1.9}
                aria-hidden="true"
                className={styles.storeIcon}
              />
              <span>{store.subtitle}</span>
            </span>
          </div>
        </div>

        <a
          href={store.storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.ctaButton}
          aria-label={store.ctaAriaLabel}
        >
          {store.ctaLabel}
        </a>
      </div>
    </aside>
  );
}
