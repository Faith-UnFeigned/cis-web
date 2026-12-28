/** Suggested contributions in US dollars. */
export const AMOUNTS = [10, 25, 50, 100];
export const DEFAULT_AMOUNT = 25;
export const MINIMUM_AMOUNT = 1;

const PAYPAL_URL = "https://www.paypal.com/paypalme/TinasheMzondiwa";

/** Where to pay. Stripe will replace PayPal here. */
export const getPaymentUrl = (amount: number) => `${PAYPAL_URL}/${amount}USD`;

/** "$25", or "$12.50" */
export const formatAmount = (amount: number) =>
  amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  });

/** Keeps what looks like an amount: up to 5 digits, and up to 2 decimals. */
export const cleanAmount = (text: string) =>
  text.replace(/[^\d.]/g, "").match(/^\d{0,5}(\.\d{0,2})?/)?.[0] ?? "";
