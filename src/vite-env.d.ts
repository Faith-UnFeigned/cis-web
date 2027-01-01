/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Address of the service in `server/`. Without it, support goes through PayPal. */
  readonly VITE_SUPPORT_SERVICE_URL?: string;
  /** The site's own address. Set by `prerender/`, and only in builds. */
  readonly VITE_SITE_URL?: string;
  /** Set by the build on pull request previews. See `src/utils/getVisiblePosts.ts`. */
  readonly VITE_SHOW_UPCOMING_POSTS?: string;
}
