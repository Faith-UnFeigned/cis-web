export type MobileAppPlatform = "android" | "ios";

export interface MobileAppStoreConfig {
  platform: MobileAppPlatform;
  appName: string;
  subtitle: string;
  ctaLabel: string;
  ctaAriaLabel: string;
  storeUrl: string;
}

export interface PlatformDetectionInput {
  userAgent: string;
  maxTouchPoints: number;
  userAgentDataPlatform?: string;
  standalone?: boolean;
}

export const IOS_APP_STORE_ID = "1067718185";
export const IOS_APP_STORE_URL =
  "https://apps.apple.com/us/app/christ-in-song-multi-language/id1067718185";
export const ANDROID_PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.tinashe.christInSong";

export const BANNER_DISMISS_STORAGE_KEY = "mobileAppBannerDismissedUntil:v1";
export const BANNER_DISMISS_DURATION_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
export const BANNER_DISMISS_EVENT = "cis:mobile-app-banner-dismissed";

/**
 * Third-party iOS browsers and in-app webviews where Apple's Smart App Banner
 * does not appear even when "Safari/" is present in the User-Agent string.
 */
const NON_SAFARI_IOS_BROWSER_RE =
  /CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|GSA\/|DuckDuckGo|Ddg\/|Focus\/|YaBrowser|UCBrowser|SamsungBrowser|FBAN|FBAV|Instagram|Line\/|MicroMessenger|Twitter|LinkedInApp|Snapchat|Pinterest|TikTok|BytedanceWebview|musical_ly|KAKAOTALK/i;

let dismissedInSession = false;

type NavigatorWithUAData = Navigator & {
  userAgentData?: {
    platform?: string;
  };
  standalone?: boolean;
};

function readBrowserEnvironment(): PlatformDetectionInput | null {
  if (typeof navigator === "undefined") {
    return null;
  }

  const nav = navigator as NavigatorWithUAData;
  return {
    userAgent: nav.userAgent ?? "",
    maxTouchPoints: nav.maxTouchPoints ?? 0,
    userAgentDataPlatform: nav.userAgentData?.platform,
    standalone: nav.standalone,
  };
}

/**
 * Determines whether the custom mobile app banner should be shown and for
 * which mobile platform.
 *
 * Returns:
 * - `"android"` on Android mobile browsers.
 * - `"ios"` on iPhone/iPad browsers where Apple's native Smart App Banner
 *   does not appear (e.g., Chrome, Firefox, Edge, in-app browsers, standalone).
 * - `null` on desktop browsers and on iPhone/iPad Safari (handled natively via
 *   the `apple-itunes-app` meta tag).
 */
export function detectMobileAppBannerPlatform(
  input?: PlatformDetectionInput | null,
): MobileAppPlatform | null {
  const env = input === undefined ? readBrowserEnvironment() : input;
  if (!env) {
    return null;
  }

  const ua = env.userAgent;
  if (/Windows Phone/i.test(ua)) {
    return null;
  }

  const uaDataPlatform = env.userAgentDataPlatform?.toLowerCase();
  if (uaDataPlatform === "android" || /Android/i.test(ua)) {
    return "android";
  }

  const isIosDevice =
    /iPhone|iPad|iPod/i.test(ua) ||
    (/Macintosh/i.test(ua) && env.maxTouchPoints > 1);

  if (!isIosDevice) {
    return null;
  }

  // Standard iOS/iPadOS Safari includes both Version/ and Safari/ without
  // third-party browser tokens, and natively renders the Smart App Banner.
  const isNativeIosSafari =
    !env.standalone &&
    /Version\//i.test(ua) &&
    /Safari\//i.test(ua) &&
    !NON_SAFARI_IOS_BROWSER_RE.test(ua);

  return isNativeIosSafari ? null : "ios";
}

export function getMobileAppStoreConfig(
  platform: MobileAppPlatform,
): MobileAppStoreConfig {
  if (platform === "android") {
    return {
      platform: "android",
      appName: "Christ in Song",
      subtitle: "Free on Google Play",
      ctaLabel: "Get",
      ctaAriaLabel: "Get Christ in Song on Google Play",
      storeUrl: ANDROID_PLAY_STORE_URL,
    };
  }

  return {
    platform: "ios",
    appName: "Christ in Song",
    subtitle: "Free on the App Store",
    ctaLabel: "Get",
    ctaAriaLabel: "Get Christ in Song on the App Store",
    storeUrl: IOS_APP_STORE_URL,
  };
}

export function isMobileAppBannerDismissed(now = Date.now()): boolean {
  if (dismissedInSession) {
    return true;
  }

  if (typeof window === "undefined") {
    return false;
  }

  try {
    const raw = window.localStorage.getItem(BANNER_DISMISS_STORAGE_KEY);
    if (!raw) {
      return false;
    }

    const dismissedUntil = Number(raw);
    if (!Number.isFinite(dismissedUntil) || now >= dismissedUntil) {
      window.localStorage.removeItem(BANNER_DISMISS_STORAGE_KEY);
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

export function dismissMobileAppBanner(now = Date.now()): void {
  dismissedInSession = true;

  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(
      BANNER_DISMISS_STORAGE_KEY,
      String(now + BANNER_DISMISS_DURATION_MS),
    );
  } catch {
    // Storage may be unavailable (e.g. private browsing); session flag still applies.
  }

  window.dispatchEvent(new Event(BANNER_DISMISS_EVENT));
}
