import type { z } from "zod";

import type {
  connectContextSchema,
  disconnectContextSchema,
  connectInputSchema,
  disconnectInputSchema,
  connectResultSchema,
  disconnectResultSchema,
  syncSchema,
  toolSchema,
  integrationSchema,
} from "./schemas.ts";

/* ~ Connection handler context types ~ */

type ConnectContext = z.infer<typeof connectContextSchema>;
type DisconnectContext = z.infer<typeof disconnectContextSchema>;

export type { ConnectContext, DisconnectContext };

/* ~ Connection handler input types ~ */

type ConnectInput = z.infer<typeof connectInputSchema>;
type DisconnectInput = z.infer<typeof disconnectInputSchema>;

export type { ConnectInput, DisconnectInput };

/* ~ Connection handler result types ~ */

type ConnectResult = z.infer<typeof connectResultSchema>;
type DisconnectResult = z.infer<typeof disconnectResultSchema>;

export type { ConnectResult, DisconnectResult };

/* ~ Sync types ~ */

export type SyncInput = z.infer<typeof syncSchema>;

/* ~ Tool types ~ */

export type ToolInput = z.infer<typeof toolSchema>;

/* ~ Integration types ~ */

export type IntegrationInput = z.infer<typeof integrationSchema>;
