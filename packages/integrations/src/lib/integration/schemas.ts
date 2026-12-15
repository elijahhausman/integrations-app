import { z } from "zod";

// Integration schema

const versionSchema = z
  .string()
  .regex(
    /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/,
  );

const toolSchema = z.strictObject({
  name: z.string(),
  handler: z.function({ input: [], output: z.void() }),
});

const syncSchema = z.strictObject({
  name: z.string(),
  handler: z.function({ input: [], output: z.void() }),
});

const integrationSchema = z.strictObject({
  id: z.string(),
  version: versionSchema,
  name: z.string(),
  description: z.string(),
  metadata: z.record(z.string(), z.string()),

  tools: z.array(toolSchema).optional(),
  syncs: z.array(syncSchema).optional(),

  onConnect: z.function({ input: [], output: z.boolean() }),
  onDisconnect: z.function({ input: [], output: z.boolean() }),
});

type IntegrationInput = z.infer<typeof integrationSchema>;
type ToolInput = z.infer<typeof toolSchema>;
type SyncInput = z.infer<typeof syncSchema>;

export type { IntegrationInput, ToolInput, SyncInput };
export { integrationSchema, toolSchema, syncSchema };
