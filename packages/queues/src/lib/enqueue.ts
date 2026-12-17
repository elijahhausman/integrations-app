import type { Prisma } from "@workspace/database";
import { createJob, type QueuePayload } from "@workspace/queues";

import axios from "axios";

import { getEnv } from "./env.ts";

type EnqueueEventResult = { jobId: string };

async function enqueueEvent(
  event: Prisma.InputJsonValue,
): Promise<EnqueueEventResult> {
  const env = getEnv();

  const apiKey = env.CLOUDFLARE_API_KEY;
  const accountId = env.CLOUDFLARE_ACCOUNT_ID;
  const queueId = env.CLOUDFLARE_QUEUE_ID;

  const api = axios.create({
    baseURL: `https://api.cloudflare.com/client/v4/accounts/${accountId}/queues/${queueId}/messages`,
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
  });

  const jobId = crypto.randomUUID();
  const payload: QueuePayload = { event, jobId };

  await createJob({ jobId, payload: event });

  try {
    await api.post("/", { body: payload });
    return { jobId };
  } catch (error) {
    throw new Error(`Cloudflare failed to enqueue an event: ${error}`);
  }
}

export { enqueueEvent };
