import { z } from "zod";

function loadEnv<T extends z.ZodType>(schema: T): z.infer<T> {
	const parsed = schema.safeParse(process.env);

	if (!parsed.success) {
		throw new Error(`Invalid env: ${parsed.error.message}`);
	}

	return parsed.data;
}

const apiSchema = z.object({
  API_ACCESS_TOKEN: z.string(),
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  PORT: z.coerce.number().default(3000),
});

const cloudflareSchema = z.object({
  CF_API_KEY: z.string().startsWith("cfat_"),
  CF_ACCOUNT_ID: z.string(),
  CF_QUEUE_ID: z.string(),
});

const envSchema = z.intersection(apiSchema, cloudflareSchema);

const env = loadEnv(envSchema);

export { env };
