import type { Prisma } from "@workspace/database";

import { z } from "zod";

/* ~ Connection handler context schemas ~ */

const connectContextSchema = z.strictObject({
  connectionId: z.string(),
  integrationId: z.string(),
  name: z.string(),
  scopes: z.array(z.string()),
});

const disconnectContextSchema = z.strictObject({
  connectionId: z.string(),
  integrationId: z.string(),
});

export { connectContextSchema, disconnectContextSchema };

/* ~ Connection handler input schemas ~ */

const connectInputSchema = z.strictObject({
  tx: z.custom<Prisma.TransactionClient>(),
  ctx: connectContextSchema,
});

const disconnectInputSchema = z.strictObject({
  tx: z.custom<Prisma.TransactionClient>(),
  ctx: disconnectContextSchema,
});

export { connectInputSchema, disconnectInputSchema };

/* ~ Connection handler result schemas ~ */

const connectResultSchema = z.promise(
  z.discriminatedUnion("success", [
    z.strictObject({
      success: z.literal(true),
      externalId: z.string(),
      metadata: z.record(z.string(), z.string()).optional(),
    }),

    z.strictObject({
      success: z.literal(false),
      message: z.string(),
    }),
  ]),
);

const disconnectResultSchema = z.promise(z.void());

export { connectResultSchema, disconnectResultSchema };

/* ~ Sync schemas ~ */

export const syncSchema = z.strictObject({
  name: z.string(),
  handler: z.function({ input: [], output: z.void() }),
});

/* ~ Tool schemas ~ */

export const toolSchema = z.strictObject({
  name: z.string(),
  handler: z.function({ input: [], output: z.void() }),
});

/* ~ Integration schemas ~ */

export const integrationSchema = z.strictObject({
  id: z.string(),

  name: z.string(),
  description: z.string(),
  metadata: z.record(z.string(), z.string()),

  limit: z.number(),
  scopes: z.array(z.string()),

  tools: z.array(toolSchema).optional(),
  syncs: z.array(syncSchema).optional(),

  onConnect: z.function({
    input: [connectContextSchema],
    output: connectResultSchema,
  }),
  onDisconnect: z.function({
    input: [disconnectContextSchema],
    output: disconnectResultSchema,
  }),
});
