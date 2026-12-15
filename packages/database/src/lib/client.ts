import { prisma, type Prisma } from "./prisma.ts";
import { handlePrismaError, PrismaError } from "./errors.ts";

export function usePrisma<A = void, T = unknown>(
  fn: (tx: Prisma.TransactionClient, args: A) => Promise<T>
) {
  return async (...args: A extends void ? [] : [args: A]): Promise<T> => {
    try {
      return await prisma.$transaction(async (tx) => {
        return fn(tx, args[0] as A);
      });
    } catch (error: unknown) {
      const handledError = handlePrismaError(error);

      if (handledError) {
        throw new PrismaError(handledError);
      };

      throw error;
    };
  };
};
