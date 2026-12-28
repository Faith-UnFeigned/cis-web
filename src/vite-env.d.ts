/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Address of the service in `server/`. Without it, support goes through PayPal. */
  readonly VITE_SUPPORT_SERVICE_URL?: string;
}
