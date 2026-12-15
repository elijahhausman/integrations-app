import { z } from "zod";

// Shared schemas

const tagsSchema = z.object({
  user_id: z.string(),
  workspace_id: z.string(),
});

const errorSchema = z.object({
  type: z.string(),
  description: z.string(),
});

type NangoTags = z.infer<typeof tagsSchema>;
type NangoError = z.infer<typeof errorSchema>;

export type { NangoError, NangoTags };
export { errorSchema, tagsSchema };

// Nango connect schemas

const connectSessionSchema = z.object({
  tags: tagsSchema,
  integrationId: z.string(),
});

const reconnectSessionSchema = z.object({
  connectionId: z.string(),
  integrationId: z.string(),
});

export { connectSessionSchema, reconnectSessionSchema };

// Webhook connection schema

const nangoConnectionBaseSchema = z.object({
  type: z.literal("auth"),
  operation: z.enum(["creation", "refresh", "override", "deletion"]),
  connectionId: z.uuid(),
  authMode: z.string(),
  providerConfigKey: z.string(),
  provider: z.string(),
  environment: z.string(),
  tags: tagsSchema,
});

const nangoConnectionSuccessSchema = nangoConnectionBaseSchema.extend({
  success: z.literal(true),
});

const nangoConnectionFailureSchema = nangoConnectionBaseSchema.extend({
  success: z.literal(false),
  error: errorSchema,
});

const nangoConnectionSchema = z.discriminatedUnion("success", [
  nangoConnectionSuccessSchema,
  nangoConnectionFailureSchema,
]);

type NangoConnection = z.infer<typeof nangoConnectionSchema>;

export { type NangoConnection, nangoConnectionSchema };

// Webhook sync schema

const checkpointsKeySchema = z.record(
  z.string(),
  z.union([z.string(), z.number(), z.boolean()]),
);

const checkpointsSchema = z.object({
  from: checkpointsKeySchema.nullable(),
  to: checkpointsKeySchema.nullable(),
});

const responseResultsSchema = z.object({
  added: z.number(),
  updated: z.number(),
  deleted: z.number(),
});

const nangoSyncBaseSchema = z.object({
  type: z.literal("sync"),
  connectionId: z.uuid(),
  providerConfigKey: z.string(),
  syncName: z.string(),
  model: z.string(),
  syncType: z.enum(["INCREMENTAL", "INITIAL", "WEBHOOK"]).optional(),
  checkpoints: checkpointsSchema.nullish(),
});

const nangoSyncSuccessSchema = nangoSyncBaseSchema.extend({
  success: z.literal(true),
  modifiedAfter: z.iso.datetime(),
  responseResults: responseResultsSchema,
});

const nangoSyncFailureSchema = nangoSyncBaseSchema.extend({
  success: z.literal(false),
  error: errorSchema,
  startedAt: z.iso.datetime(),
  failedAt: z.iso.datetime(),
});

const nangoSyncSchema = z.discriminatedUnion("success", [
  nangoSyncSuccessSchema,
  nangoSyncFailureSchema,
]);

type NangoSync = z.infer<typeof nangoSyncSchema>;

export { type NangoSync, nangoSyncSchema };

// Webhook forward schema

const nangoForwardSchema = z.object({
  type: z.literal("forward"),
  connectionId: z.uuid(),
  providerConfigKey: z.string(),
  from: z.string(),
  payload: z.unknown(),
  unverified: z.boolean().optional(),
});

type NangoForward = z.infer<typeof nangoForwardSchema>;

export { type NangoForward, nangoForwardSchema };

// Unified webhook schema

const nangoWebhookSchema = z.discriminatedUnion("type", [
  nangoConnectionSchema,
  nangoSyncSchema,
  nangoForwardSchema,
]);

type NangoWebhook = z.infer<typeof nangoWebhookSchema>;

export { type NangoWebhook, nangoWebhookSchema };
