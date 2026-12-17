import { syncSchema } from "../schemas.ts";
import type { SyncInput } from "../types.ts";

class Sync implements SyncInput {
  public readonly name: string;
  public readonly handler: () => void;

  constructor(input: SyncInput) {
    const parsed = syncSchema.parse(input);

    this.name = parsed.name;
    this.handler = input.handler;
  }
}

function sync(input: SyncInput) {
  return new Sync(input);
}

export { Sync, sync };
