import "dotenv/config";

import { z } from "zod";

function loadEnv<T extends z.ZodType>(schema: T): z.infer<T> {
  const parsed = schema.safeParse(process.env);

  if (!parsed.success) {
    throw new Error(`Invalid env: ${parsed.error.message}`);
  }

  return parsed.data;
}

const env = loadEnv(
  z.object({
    /* ~ Cloudflare ~ */
    CLOUDFLARE_API_KEY: z.string().startsWith("cfat_"),
    CLOUDFLARE_ACCOUNT_ID: z.string(),
    CLOUDFLARE_QUEUE_ID: z.string(),

    /* ~ Hono ~ */
    API_ACCESS_TOKEN: z.string(),
    PORT: z.coerce.number().default(3000),

    /* ~ Nango ~ */
    NANGO_API_KEY: z.string(),
    NANGO_WEBHOOK_SIGNING_KEY: z.string(),
    NODE_ENV: z
      .enum(["development", "staging", "production"])
      .default("development"),

    /* ~ Postgres ~ */
    DATABASE_URL: z.string(),
  }),
);

export { env };
