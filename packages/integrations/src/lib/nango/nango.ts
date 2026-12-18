import { Nango } from "@nangohq/node";

const API_KEY = process.env.NANGO_API_KEY;
const WEBHOOK_SIGNING_KEY = process.env.NANGO_WEBHOOK_SIGNING_KEY;

const globalForNango = globalThis as unknown as {
  nango?: Nango;
};

export function createNango() {
  if (!API_KEY || !WEBHOOK_SIGNING_KEY) {
    throw new Error(`Nango is missing required environment variables`);
  }

  if (globalForNango.nango) {
    return globalForNango.nango;
  }

  const nango = new Nango({
    secretKey: API_KEY,
    webhookSigningKey: WEBHOOK_SIGNING_KEY,
  });

  if (process.env.NODE_ENV !== "production") {
    globalForNango.nango = nango;
  }

  return nango;
}
