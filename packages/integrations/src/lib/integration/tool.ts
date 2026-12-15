import { type ToolInput, toolSchema } from "./schemas.ts";

class Tool {
  public readonly name: string;
  public readonly handler: () => void;

  constructor(input: ToolInput) {
    const { name, handler } = toolSchema.parse(input);

    this.name = name;
    this.handler = handler;
  }
}

function tool(input: ToolInput) {
  return new Tool(input);
}

export { Tool, tool };
