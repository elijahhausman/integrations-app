import { type SyncInput, syncSchema } from "./schemas.ts";

class Sync {
  public readonly name: string;
  public readonly handler: () => void;

  constructor(input: SyncInput) {
    const { name, handler } = syncSchema.parse(input);

    this.name = name;
    this.handler = handler;
  }
}

function sync(input: SyncInput) {
  return new Sync(input);
}

export { Sync, sync };
