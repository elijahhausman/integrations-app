import { getPrisma } from "@workspace/database";

import type {
  ConnectInput,
  DisconnectInput,
  ConnectContext,
  DisconnectContext,
  ConnectResult,
  DisconnectResult,
} from "../types.ts";

function connect(handler: (input: ConnectInput) => ConnectResult) {
  return async (ctx: ConnectContext) => {
    return getPrisma().$transaction(async (tx) => {
      return handler({ tx, ctx });
    });
  };
}

function disconnect(handler: (input: DisconnectInput) => DisconnectResult) {
  return async (ctx: DisconnectContext) => {
    return getPrisma().$transaction(async (tx) => {
      return handler({ tx, ctx });
    });
  };
}

export { connect, disconnect };
