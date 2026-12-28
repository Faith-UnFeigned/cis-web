import assert from "node:assert/strict";
import { once } from "node:events";
import type { AddressInfo } from "node:net";
import { after, before, test } from "node:test";
import type Stripe from "stripe";

import { readConfig } from "../src/config.ts";
import { createRateLimit } from "../src/rateLimit.ts";
import { createSupportServer } from "../src/server.ts";
import { getCheckoutParams, MAXIMUM_CENTS, parseSupportRequest } from "../src/support.ts";

const SITE = "https://www.christinsong.app";

test("accepts only whole cents within the limits, and known frequencies", () => {
  assert.deepEqual(parseSupportRequest({ amount: 1250, frequency: "monthly" }), { amount: 1250, frequency: "monthly" });
  assert.deepEqual(parseSupportRequest({ amount: 100, frequency: "once", currency: "jpy" }), {
    amount: 100,
    frequency: "once",
  });

  const refused = [
    null,
    "once",
    {},
    { amount: 99, frequency: "once" },
    { amount: MAXIMUM_CENTS + 1, frequency: "once" },
    { amount: 1000.5, frequency: "once" },
    { amount: "1000", frequency: "once" },
    { amount: -1000, frequency: "once" },
    { amount: 1000 },
    { amount: 1000, frequency: "yearly" },
  ];
  for (const body of refused) assert.equal(parseSupportRequest(body), null, JSON.stringify(body));
});

test("asks Stripe for a subscription only when monthly, always in US dollars", () => {
  const monthly = getCheckoutParams({ amount: 1000, frequency: "monthly" }, SITE);
  assert.equal(monthly.mode, "subscription");
  assert.deepEqual(monthly.line_items?.[0].price_data?.recurring, { interval: "month" });
  assert.equal(monthly.success_url, `${SITE}/support?thanks=monthly&amount=1000`);

  const single = getCheckoutParams({ amount: 2500, frequency: "once" }, SITE);
  assert.equal(single.mode, "payment");
  assert.equal(single.line_items?.[0].price_data?.recurring, undefined);
  for (const params of [monthly, single]) {
    assert.equal(params.line_items?.[0].price_data?.currency, "usd");
    assert.notEqual(params.submit_type, "donate");
  }
});

test("uses the catalog product when there is one, or else the app icon", () => {
  const products = { monthly: "prod_monthly" };
  const monthly = getCheckoutParams({ amount: 1000, frequency: "monthly" }, SITE, products).line_items?.[0].price_data;
  assert.equal(monthly?.product, "prod_monthly");
  assert.equal(monthly?.product_data, undefined);
  assert.equal(monthly?.unit_amount, 1000);

  const single = getCheckoutParams({ amount: 2500, frequency: "once" }, SITE, products).line_items?.[0].price_data;
  assert.equal(single?.product, undefined);
  assert.deepEqual(single?.product_data?.images, [`${SITE}/icons/icon-512.png`]);
});

test("reads product IDs, and refuses anything else", () => {
  const env = { STRIPE_SECRET_KEY: "rk_test_example", STRIPE_MONTHLY_PRODUCT: " prod_a " };
  assert.deepEqual(readConfig(env).products, { monthly: "prod_a", once: undefined });
  assert.throws(() => readConfig({ ...env, STRIPE_ONE_TIME_PRODUCT: "price_b" }), /STRIPE_ONE_TIME_PRODUCT/);
});

test("needs a secret or restricted key, and full addresses", () => {
  const key = "rk_test_example";
  assert.deepEqual(readConfig({ STRIPE_SECRET_KEY: key }).siteOrigins, [SITE, "https://christinsong.app"]);
  assert.deepEqual(readConfig({ STRIPE_SECRET_KEY: key, SITE_ORIGINS: `${SITE}/, http://localhost:5173` }).siteOrigins, [
    SITE,
    "http://localhost:5173",
  ]);
  assert.throws(() => readConfig({}), /STRIPE_SECRET_KEY/);
  assert.throws(() => readConfig({ STRIPE_SECRET_KEY: "pk_live_example" }), /STRIPE_SECRET_KEY/);
  assert.throws(() => readConfig({ STRIPE_SECRET_KEY: key, SITE_ORIGINS: "christinsong.app" }), /SITE_ORIGINS/);
});

test("limits each visitor, then starts over", () => {
  let time = 0;
  const isWithinLimit = createRateLimit(() => time);
  for (let i = 0; i < 20; i++) assert.equal(isWithinLimit("a"), true);
  assert.equal(isWithinLimit("a"), false);
  assert.equal(isWithinLimit("b"), true);
  time = 10 * 60 * 1000;
  assert.equal(isWithinLimit("a"), true);
});

const received: Stripe.Checkout.SessionCreateParams[] = [];
let isStripeDown = false;
const server = createSupportServer({
  siteOrigins: [SITE],
  createCheckout: async (params) => {
    if (isStripeDown) throw new Error("Stripe is down");
    received.push(params);
    return { url: "https://checkout.stripe.com/c/pay/example" };
  },
});
let address = "";
before(async () => {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  address = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
after(() => server.close());

const post = (body: string, headers: Record<string, string> = { Origin: SITE }) =>
  fetch(`${address}/checkout`, { method: "POST", body, headers: { "Content-Type": "application/json", ...headers } });

test("answers with the address of the payment page", async () => {
  const response = await post('{"amount":1000,"frequency":"monthly"}');
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("access-control-allow-origin"), SITE);
  assert.deepEqual(await response.json(), { url: "https://checkout.stripe.com/c/pay/example" });
  assert.equal(received.at(-1)?.line_items?.[0].price_data?.unit_amount, 1000);
});

test("refuses other websites and bad requests before reaching Stripe", async () => {
  const before = received.length;
  assert.equal((await post('{"amount":1000,"frequency":"once"}', { Origin: "https://example.com" })).status, 403);
  assert.equal((await post('{"amount":1000,"frequency":"once"}', {})).status, 403);
  assert.equal((await post("not json")).status, 400);
  assert.equal((await post('{"amount":1,"frequency":"once"}')).status, 400);
  assert.equal((await post(JSON.stringify({ amount: 1000, frequency: "once", extra: "x".repeat(2000) }))).status, 400);
  assert.equal((await fetch(`${address}/checkout`, { headers: { Origin: SITE } })).status, 405);
  assert.equal(received.length, before);
});

test("answers the browser's check before the request", async () => {
  const response = await fetch(`${address}/checkout`, { method: "OPTIONS", headers: { Origin: SITE } });
  assert.equal(response.status, 204);
  assert.equal(response.headers.get("access-control-allow-headers"), "Content-Type");
});

test("hides the details when Stripe fails", async () => {
  isStripeDown = true;
  const response = await post('{"amount":1000,"frequency":"once"}');
  isStripeDown = false;
  assert.equal(response.status, 502);
  assert.deepEqual(await response.json(), { error: "checkout_failed" });
});

test("reports its health", async () => {
  assert.equal((await fetch(`${address}/health`)).status, 200);
});
