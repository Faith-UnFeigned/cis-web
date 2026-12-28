import type Stripe from "stripe";

export type Frequency = "monthly" | "once";

export interface SupportRequest {
  /** In US cents. */
  amount: number;
  frequency: Frequency;
}

const CURRENCY = "usd";

// The Support page has the same limits, in src/Pages/Support/SupportCard/giving.ts.
export const MINIMUM_CENTS = 100;
export const MAXIMUM_CENTS = 1_000_000;

/** The request if everything in it is allowed, or null. Never trust what the page sends. */
export function parseSupportRequest(body: unknown): SupportRequest | null {
  if (typeof body !== "object" || body === null) return null;
  const { amount, frequency } = body as Record<string, unknown>;

  if (frequency !== "monthly" && frequency !== "once") return null;
  if (typeof amount !== "number" || !Number.isInteger(amount)) return null;
  if (amount < MINIMUM_CENTS || amount > MAXIMUM_CENTS) return null;
  return { amount, frequency };
}

/** What Stripe's payment page asks for, and where it goes afterwards. */
export function getCheckoutParams(
  { amount, frequency }: SupportRequest,
  siteOrigin: string,
): Stripe.Checkout.SessionCreateParams {
  const isMonthly = frequency === "monthly";

  return {
    mode: isMonthly ? "subscription" : "payment",
    // Contributions aren't charitable donations, so never "donate".
    submit_type: isMonthly ? "subscribe" : "pay",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: CURRENCY,
          unit_amount: amount,
          product_data: { name: isMonthly ? "Monthly support for Christ in Song" : "Support for Christ in Song" },
          ...(isMonthly ? { recurring: { interval: "month" as const } } : {}),
        },
      },
    ],
    // Charges the US dollar amount that the Support page showed.
    adaptive_pricing: { enabled: false },
    custom_text: { submit: { message: "Contributions are not tax deductible." } },
    success_url: `${siteOrigin}/support?thanks=${frequency}&amount=${amount}`,
    cancel_url: `${siteOrigin}/support`,
  };
}
