import { nango } from "@workspace/integrations";

import { Hono } from "hono";

import { enqueueEvent } from "../lib/queues.ts";

const app = new Hono();

app.post("/nango", async (c) => {
  const rawBody = await c.req.text();
  const isValid = nango.verifyIncomingWebhookRequest(rawBody, c.req.header());

  if (!isValid) {
    return c.json({ success: false, message: 'Invalid signature' }, 401);
  };

  const nangoWebhook = JSON.parse(rawBody);
  const result = await enqueueEvent(nangoWebhook);

  if (!result.success) {
    return c.json({ success: false, error: result.error }, 502);
  }

  return c.json({ success: true, jobId: result.jobId }, 202);
});

app.onError((error, c) => {
  console.error("An error occured with Nango:", error.message);
  return c.json({ message: "An unexpected error has occured. Please try again." }, 500);
});

export default app;
