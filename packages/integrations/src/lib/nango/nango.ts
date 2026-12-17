import { Nango } from "@nangohq/node";

import { getEnv } from "../env.ts";

const globalForNango = globalThis as unknown as {
  nango?: Nango;
};

function getNango() {
  if (globalForNango.nango) {
    return globalForNango.nango;
  }

  const env = getEnv();

  const nango = new Nango({
    secretKey: env.NANGO_API_KEY,
    webhookSigningKey: env.NANGO_WEBHOOK_SIGNING_KEY,
  });

  if (env.NODE_ENV !== "production") {
    globalForNango.nango = nango;
  }

  return nango;
}

export { getNango };
