import type Stripe from "stripe";

export type Frequency = "monthly" | "once";

export interface SupportRequest {
  /** In US cents. */
  amount: number;
  frequency: Frequency;
}

/** IDs of products in Stripe's catalog, whose name and image Stripe then shows. */
export type SupportProducts = Partial<Record<Frequency, string>>;

const CURRENCY = "usd";
/** Shown when there is no catalog product. Stripe needs a public address. */
const DEFAULT_IMAGE_URL = "https://www.christinsong.app/icons/icon-512.png";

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
  products: SupportProducts = {},
): Stripe.Checkout.SessionCreateParams {
  const isMonthly = frequency === "monthly";
  const product = products[frequency];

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
          ...(product
            ? { product }
            : {
                product_data: {
                  name: isMonthly ? "Monthly support for Christ in Song" : "Support for Christ in Song",
                  images: [DEFAULT_IMAGE_URL],
                },
              }),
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
