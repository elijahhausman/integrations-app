import { Nango } from "@nangohq/node";

import { env } from "./env.ts";

const globalForNango = globalThis as unknown as {
  nango: Nango;
};

export const nango =
  globalForNango.nango ||
  new Nango({
    secretKey: env.NANGO_API_KEY,
    webhookSigningKey: env.NANGO_WEBHOOK_SIGNING_KEY,
  });

if (env.NODE_ENV !== "production") {
  globalForNango.nango = nango;
}
