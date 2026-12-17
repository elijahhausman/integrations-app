import { integrationSchema } from "../schemas.ts";

import { Sync } from "../sync/sync.ts";
import { Tool } from "../tool/tool.ts";

import type {
  IntegrationInput,
  ConnectContext,
  DisconnectContext,
  ConnectResult,
  DisconnectResult,
} from "../types.ts";

class Integration implements IntegrationInput {
  public readonly id: string;

  public readonly name: string;
  public readonly description: string;
  public readonly metadata: Record<string, string>;

  public readonly limit: number;
  public readonly scopes: string[];

  public readonly tools: Tool[];
  public readonly syncs: Sync[];

  public readonly onConnect: (ctx: ConnectContext) => ConnectResult;
  public readonly onDisconnect: (ctx: DisconnectContext) => DisconnectResult;

  constructor(input: IntegrationInput) {
    const {
      id,
      name,
      description,
      metadata,
      limit,
      scopes,
      onConnect,
      onDisconnect,
    } = integrationSchema.parse(input);

    this.id = id;

    this.name = name;
    this.description = description;
    this.metadata = metadata ?? {};

    this.limit = limit;
    this.scopes = scopes;

    this.tools = (input.tools ?? []).map((item) => {
      if (!(item instanceof Tool)) {
        throw new Error(`Tool "${item?.name}" must be an instance of Tool.`);
      }

      return item;
    });

    this.syncs = (input.syncs ?? []).map((item) => {
      if (!(item instanceof Sync)) {
        throw new Error(`Sync "${item?.name}" must be an instance of Sync.`);
      }

      return item;
    });

    this.onConnect = onConnect;
    this.onDisconnect = onDisconnect;
  }
}

function integration(input: IntegrationInput) {
  return new Integration(input);
}

export { Integration, integration };
