import { Sync, Tool } from "./index.ts";
import { type IntegrationInput, integrationSchema } from "./schemas.ts";

class Integration {
  public readonly id: string;
  public readonly version: string;
  public readonly name: string;
  public readonly description: string;
  public readonly metadata: Record<string, string>;

  public readonly tools: Tool[];
  public readonly syncs: Sync[];

  public readonly onConnect: () => boolean;
  public readonly onDisconnect: () => boolean;

  constructor(input: IntegrationInput) {
    const {
      id,
      version,
      name,
      description,
      metadata,
      onConnect,
      onDisconnect,
    } = integrationSchema.parse(input);

    this.id = id;
    this.version = version;
    this.name = name;
    this.description = description;
    this.metadata = metadata ?? {};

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

export { integration };
