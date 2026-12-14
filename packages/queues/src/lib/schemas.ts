import { z } from "zod";

const queuePayloadSchema = z.object({
  event: z.unknown(),
  jobId: z.uuid(),
});

type QueuePayload = z.infer<typeof queuePayloadSchema>;

type ParsePayloadResult<T> =
  | { success: true; event: T; jobId: string }
  | { success: false; error: string };

function parsePayload<S extends z.ZodType>(
  schema: S,
  payload: unknown
): ParsePayloadResult<z.output<S>> {
  const envelope = queuePayloadSchema.safeParse(payload);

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

export { parsePayload, type QueuePayload };
