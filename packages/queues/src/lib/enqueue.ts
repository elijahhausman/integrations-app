import type { Prisma } from "@workspace/database";
import { type QueuePayload, queries } from "@workspace/queues";

import axios from "axios";

const API_KEY = process.env.CLOUDFLARE_API_KEY;
const ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
const QUEUE_ID = process.env.CLOUDFLARE_QUEUE_ID;

async function enqueueEvent(
  event: Prisma.InputJsonValue,
): Promise<{ jobId: string }> {
  if (!API_KEY || !ACCOUNT_ID || !QUEUE_ID) {
    throw new Error(`Cloudflare is missing required environment variables.`);
  }

  const api = axios.create({
    baseURL: `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/queues/${QUEUE_ID}/messages`,
    headers: {
      Authorization: `Bearer ${API_KEY}`,
    },
  });

  const jobId = crypto.randomUUID();
  const payload: QueuePayload = { event, jobId };

  await queries.createJob({ jobId, payload: event });

  try {
    await api.post("/", { body: payload });
    return { jobId };
  } catch (error) {
    throw new Error(`Cloudflare failed to enqueue an event: ${error}`);
  }
}

export { enqueueEvent };
