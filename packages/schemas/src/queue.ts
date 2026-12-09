import { z } from "zod";

const queueSchema = z.object({
  event: z.unknown(),
  jobId: z.uuid(),
});

type ParsePayloadResult<T> =
  | { success: true; event: T; jobId: string }
  | { success: false; error: string };

function parsePayload<S extends z.ZodType>(
  schema: S,
  payload: unknown
): ParsePayloadResult<z.output<S>> {
  const envelope = queueSchema.safeParse(payload);

  if (!envelope.success) {
    return {
      success: false,
      error: envelope.error.message,
    };
  };

  const parsed = schema.safeParse(envelope.data.event);

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.message,
    };
  };

  return {
    success: true,
    event: parsed.data,
    jobId: envelope.data.jobId,
  };
}

export { queueSchema, parsePayload };
