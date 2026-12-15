import { z } from "zod";

function loadEnv<T extends z.ZodRawShape>(schema: z.ZodObject<T>) {
  const parsed = schema.safeParse(process.env);

  if (!parsed.success) {
    throw new Error(`Invalid env: ${parsed.error.message}`);
  }

  return parsed.data;
}

const env = loadEnv(
  z.object({
    CLOUDFLARE_API_KEY: z.string().startsWith("cfat_"),
    CLOUDFLARE_ACCOUNT_ID: z.string(),
    CLOUDFLARE_QUEUE_ID: z.string(),
  }),
);

export { env };
