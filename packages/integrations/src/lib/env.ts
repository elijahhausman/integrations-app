import { z } from "zod";

function loadEnv<T extends z.ZodRawShape>(schema: z.ZodObject<T>) {
  const parsed = schema.safeParse(process.env);

  if (!parsed.success) {
    throw new Error(`Invalid env: ${parsed.error.message}`);
  }

  return parsed.data;
}

const envSchema = z.object({
  NANGO_API_KEY: z.string(),
  NANGO_WEBHOOK_SIGNING_KEY: z.string(),
  NODE_ENV: z
    .enum(["development", "staging", "production"])
    .default("development"),
});

type Env = z.infer<typeof envSchema>;

let env: Env | undefined;

function getEnv() {
  if (!env) {
    env = loadEnv(envSchema);
  }

  return env;
}

export { getEnv };
