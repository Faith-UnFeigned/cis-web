export type Frequency = "monthly" | "once";

/** The service in `server/` that opens Stripe's payment page. */
const SERVICE_URL = cleanAddress(import.meta.env.VITE_SUPPORT_SERVICE_URL);

/** Without the service's address, support goes through PayPal, one time only. */
export const isStripeReady = SERVICE_URL !== "";

/** The service may be asleep, and takes up to a minute to wake. */
const CHECKOUT_TIMEOUT_MS = 75_000;

/** Wakes the service while the visitor is still choosing. */
export function wakeSupportService() {
  if (!isStripeReady) {
    console.info("Support goes through PayPal: this site was built without VITE_SUPPORT_SERVICE_URL.");
    return;
  }
  fetch(`${SERVICE_URL}/health`).catch(() => {
    // Giving shows an error if the service is still down by then.
  });
}

/** The address of a Stripe payment page for this amount, in US dollars. */
export async function createCheckout(amount: number, frequency: Frequency): Promise<string> {
  const response = await fetch(`${SERVICE_URL}/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount: Math.round(amount * 100), frequency }),
    signal: AbortSignal.timeout(CHECKOUT_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`The support service answered with HTTP ${response.status}`);

  const { url } = (await response.json()) as { url?: unknown };
  if (typeof url !== "string") throw new Error("The support service returned no payment page");
  return url;
}

/** Allows for an address pasted without `https://`, or with a slash at the end. */
function cleanAddress(value = ""): string {
  const address = value.trim().replace(/\/+$/, "");
  return address === "" || /^https?:\/\//.test(address) ? address : `https://${address}`;
}
