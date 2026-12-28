import type { Frequency } from "../../../api/supportApi";
import { PAYPAL_URL } from "../../../data/links";

/** Suggested contributions in US dollars. */
export const AMOUNTS: Record<Frequency, number[]> = {
  monthly: [5, 10, 25, 50],
  once: [10, 25, 50, 100],
};
export const DEFAULT_AMOUNTS: Record<Frequency, number> = { monthly: 10, once: 25 };

// The service checks the same limits, in server/src/support.ts.
export const MINIMUM_AMOUNT = 1;
export const MAXIMUM_AMOUNT = 10_000;

/** Where to pay without Stripe. */
export const getPayPalUrl = (amount: number) => `${PAYPAL_URL}/${amount}USD`;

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
