import { createPrisma } from "@workspace/database";

import type {
  ConnectInput,
  DisconnectInput,
  ConnectContext,
  DisconnectContext,
  ConnectResult,
  DisconnectResult,
} from "../types.ts";

function connect(handler: (input: ConnectInput) => ConnectResult) {
  const prisma = createPrisma();

  return async (ctx: ConnectContext) => {
    return prisma.$transaction(async (tx) => {
      return handler({ tx, ctx });
    });
  };
}

function disconnect(handler: (input: DisconnectInput) => DisconnectResult) {
  const prisma = createPrisma();

  return async (ctx: DisconnectContext) => {
    return prisma.$transaction(async (tx) => {
      return handler({ tx, ctx });
    });
  };
}

export { connect, disconnect };
