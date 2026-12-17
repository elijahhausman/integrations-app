import { toolSchema } from "../schemas.ts";
import type { ToolInput } from "../types.ts";

class Tool implements ToolInput {
  public readonly name: string;
  public readonly handler: () => void;

  constructor(input: ToolInput) {
    const parsed = toolSchema.parse(input);

    this.name = parsed.name;
    this.handler = input.handler;
  }
}

function tool(input: ToolInput) {
  return new Tool(input);
}

export { Tool, tool };
