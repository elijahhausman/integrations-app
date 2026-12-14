import type { QueuePayload } from "@workspace/queues";

import axios from "axios";

import { env } from "./env.ts";

const apiKey = env.CF_API_KEY;
const accountId = env.CF_ACCOUNT_ID;
const queueId = env.CF_QUEUE_ID;

const api = axios.create({
  baseURL: `https://api.cloudflare.com/client/v4/accounts/${accountId}/queues/${queueId}/messages`,
  headers: {
    Authorization: `Bearer ${apiKey}`
  }
})

type EnqueueEventResult =
  | { success: true, jobId: string }
  | { success: false, error: unknown }

async function enqueueEvent(event: unknown): Promise<EnqueueEventResult> {
  const jobId = crypto.randomUUID();
  const payload: QueuePayload = { event, jobId };
  
  try {
    await api.post("/", {
      body: payload
    });

    return { success: true, jobId };
  } catch (error) {
    console.error(`An error occured with Cloudflare:`, error);

    return { success: false, error };
  };
};

export { enqueueEvent };
