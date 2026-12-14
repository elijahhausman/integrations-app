import dotenv from "dotenv";

dotenv.config({
  path: [
    "../../.env",
    ".env",
  ]
});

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
    API_ACCESS_TOKEN: z.string(),
    PORT: z.coerce.number().default(3000),
  })
);

export { env };
