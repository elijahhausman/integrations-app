import { Prisma } from "./prisma.ts";

const STATUS_BY_CODE: Record<string, number> = {
  P1000: 401,
  P1001: 503,
  P1002: 503,
  P1003: 503,
  P1013: 400,
  P2000: 400,
  P2002: 409,
  P2003: 409,
  P2010: 400,
  P2011: 400,
  P2017: 409,
  P2024: 503,
  P2025: 404,
  P2034: 409,
};

const MESSAGE_BY_CODE: Record<string, string> = {
  P1000: "Database credentials are invalid.",
  P1001: "Database server is unreachable.",
  P1002: "Database connection timed out.",
  P1003: "Database does not exist.",
  P1013: "The provided database connection string is invalid.",
  P2000: "The provided value is too long for the column type.",
  P2002: "Unique constraint failed.",
  P2003: "Foreign key constraint failed.",
  P2010: "Raw query failed.",
  P2011: "Required field is missing.",
  P2017: "The selected records are not connected by this relation.",
  P2024: "Timed out while waiting for a database connection from the pool.",
  P2025: "One or more required records were not found.",
  P2034: "Transaction failed due to a write conflict. Please retry again.",
};

interface IPrismaError {
  status: number;
  message: string;
}

class PrismaError extends Error implements IPrismaError {
  status: number;
  message: string;

  constructor({ status, message }: IPrismaError) {
    super(message);

    this.status = status;
    this.message = message;
  }
}

function handlePrismaError(error: unknown) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    return {
      status: STATUS_BY_CODE[error.code] || 400,
      message: MESSAGE_BY_CODE[error.code] || error.message,
    };
  }

  if (error instanceof Prisma.PrismaClientInitializationError) {
    return {
      status: 503,
      message: "Prisma failed to initialize a database connection.",
    };
  }

  if (error instanceof Prisma.PrismaClientValidationError) {
    return {
      status: 400,
      message: "Prisma rejected the query shape or argument types.",
    };
  }

  return null;
}

function isPrismaError(error: unknown): boolean {
  return error instanceof PrismaError;
}

export { handlePrismaError, isPrismaError, PrismaError };
