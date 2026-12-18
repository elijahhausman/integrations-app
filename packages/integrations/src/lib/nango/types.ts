import type { z } from "zod";

import type {
  tagsSchema,
  errorSchema,
  nangoConnectionSchema,
  nangoSyncSchema,
  nangoWebhookSchema,
} from "./schemas.ts";

/* ~ Shared types ~ */

type NangoTags = z.infer<typeof tagsSchema>;
type NangoError = z.infer<typeof errorSchema>;

export type { NangoError, NangoTags };

/* ~ Connection types ~ */

type NangoConnection = z.infer<typeof nangoConnectionSchema>;

export type { NangoConnection };

/* ~ Sync types ~ */

type SyncConnection = z.infer<typeof nangoSyncSchema>;

export type { SyncConnection };

/* ~ Unified webhook types ~ */

type NangoWebhook = z.infer<typeof nangoWebhookSchema>;

export type { NangoWebhook };
