import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import type Stripe from "stripe";

import { createRateLimit } from "./rateLimit.ts";
import { getCheckoutParams, parseSupportRequest, type SupportProducts } from "./support.ts";

const MAX_BODY_BYTES = 1000;

export interface ServerOptions {
  siteOrigins: string[];
  products?: SupportProducts;
  createCheckout: (params: Stripe.Checkout.SessionCreateParams) => Promise<{ url: string | null }>;
}

/**
 * - `GET /health` answers "ok". The Support page calls it to wake the service.
 * - `POST /checkout` takes `{ amount, frequency }` and answers with the `url`
 *   of a Stripe payment page.
 */
export function createSupportServer({ siteOrigins, products, createCheckout }: ServerOptions) {
  const isWithinLimit = createRateLimit();

  const startCheckout = async (request: IncomingMessage, response: ServerResponse, siteOrigin: string) => {
    if (!isWithinLimit(getVisitor(request))) {
      return sendJson(response, 429, { error: "too_many_requests" });
    }
    const support = parseSupportRequest(await readJson(request));
    if (!support) return sendJson(response, 400, { error: "invalid_request" });

    try {
      const { url } = await createCheckout(getCheckoutParams(support, siteOrigin, products));
      if (!url) throw new Error("Stripe returned no payment page");
      return sendJson(response, 200, { url });
    } catch (error) {
      console.error("Could not create a payment page:", error instanceof Error ? error.message : error);
      return sendJson(response, 502, { error: "checkout_failed" });
    }
  };

  return createServer(async (request, response) => {
    const { origin } = request.headers;
    const isAllowedOrigin = origin !== undefined && siteOrigins.includes(origin);
    response.setHeader("Vary", "Origin");
    response.setHeader("Cache-Control", "no-store");
    if (isAllowedOrigin) response.setHeader("Access-Control-Allow-Origin", origin);

    const path = request.url?.split("?")[0];
    if (path === "/health" && request.method === "GET") {
      return sendJson(response, 200, { status: "ok" });
    }
    if (path !== "/checkout") return sendJson(response, 404, { error: "not_found" });
    if (!isAllowedOrigin) {
      console.warn(`Refused a request from ${JSON.stringify(origin ?? "no address")}, which isn't in SITE_ORIGINS`);
      return sendJson(response, 403, { error: "forbidden" });
    }

    if (request.method === "OPTIONS") {
      response.setHeader("Access-Control-Allow-Methods", "POST");
      response.setHeader("Access-Control-Allow-Headers", "Content-Type");
      response.setHeader("Access-Control-Max-Age", "86400");
      return response.writeHead(204).end();
    }
    if (request.method !== "POST") return sendJson(response, 405, { error: "method_not_allowed" });
    return startCheckout(request, response, origin);
  });
}

/** Render puts the visitor's address first in `X-Forwarded-For`. */
function getVisitor(request: IncomingMessage): string {
  const forwarded = request.headers["x-forwarded-for"];
  const first = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(",")[0].trim();
  return first || request.socket.remoteAddress || "unknown";
}

/** The body as JSON, or null if it is too long or isn't JSON. */
async function readJson(request: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  let size = 0;
  try {
    for await (const chunk of request) {
      size += chunk.length;
      if (size <= MAX_BODY_BYTES) chunks.push(chunk);
    }
    return size > MAX_BODY_BYTES ? null : JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return null;
  }
}

function sendJson(response: ServerResponse, status: number, body: object) {
  response.writeHead(status, { "Content-Type": "application/json" }).end(JSON.stringify(body));
}
