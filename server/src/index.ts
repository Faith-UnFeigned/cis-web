import Stripe from "stripe";

import { readConfig } from "./config.ts";
import { createSupportServer } from "./server.ts";

const { stripeKey, products, siteOrigins, port } = readConfig(process.env);
const stripe = new Stripe(stripeKey, { timeout: 20_000, maxNetworkRetries: 2 });

createSupportServer({
  siteOrigins,
  products,
  createCheckout: (params) => stripe.checkout.sessions.create(params),
}).listen(port, "0.0.0.0", () => {
  const mode = stripeKey.includes("_test_") ? "test" : "live";
  console.log(`Listening on port ${port} in Stripe ${mode} mode, for ${siteOrigins.join(" and ")}`);
});
