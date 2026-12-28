import type { SupportProducts } from "./support.ts";

/** Where the website runs. Only these pages may start a payment. */
const DEFAULT_SITE_ORIGINS = "https://www.christinsong.app,https://christinsong.app";

export interface Config {
  stripeKey: string;
  products: SupportProducts;
  siteOrigins: string[];
  port: number;
}

/** Reads the settings, and stops with a clear message if one is missing or wrong. */
export function readConfig(env: NodeJS.ProcessEnv): Config {
  const stripeKey = env.STRIPE_SECRET_KEY?.trim() ?? "";
  if (!/^(sk|rk)_(test|live)_/.test(stripeKey)) {
    throw new Error("STRIPE_SECRET_KEY must be a Stripe secret or restricted key, starting with sk_ or rk_.");
  }

  const siteOrigins = (env.SITE_ORIGINS?.trim() || DEFAULT_SITE_ORIGINS)
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean);
  for (const origin of siteOrigins) {
    if (!URL.canParse(origin) || new URL(origin).origin !== origin) {
      throw new Error(`SITE_ORIGINS has "${origin}", which isn't an address such as https://www.christinsong.app.`);
    }
  }

  const products = {
    monthly: readProductId(env, "STRIPE_MONTHLY_PRODUCT"),
    once: readProductId(env, "STRIPE_ONE_TIME_PRODUCT"),
  };

  return { stripeKey, products, siteOrigins, port: Number(env.PORT) || 10000 };
}

function readProductId(env: NodeJS.ProcessEnv, name: string): string | undefined {
  const id = env[name]?.trim();
  if (!id) return undefined;
  if (!id.startsWith("prod_")) throw new Error(`${name} must be a Stripe product ID, starting with prod_.`);
  return id;
}
