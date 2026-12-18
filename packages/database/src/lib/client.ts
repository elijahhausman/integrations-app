import { handlePrismaError, PrismaError } from "./errors.ts";
import { type Prisma, createPrisma } from "./prisma.ts";

export function usePrisma<A = undefined, T = unknown>(
  fn: (tx: Prisma.TransactionClient, args: A) => Promise<T>,
) {
  const prisma = createPrisma();

  return async (...args: A extends undefined ? [] : [args: A]): Promise<T> => {
    try {
      return await prisma.$transaction(async (tx) => {
        return fn(tx, args[0] as A);
      });
    } catch (error: unknown) {
      const handledError = handlePrismaError(error);

      if (handledError) {
        throw new PrismaError(handledError);
      }

      throw error;
    }
  };
}
