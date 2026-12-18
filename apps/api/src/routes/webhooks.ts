import { createNango } from "@workspace/integrations";
import { enqueueEvent } from "@workspace/queues";

import { Hono } from "hono";

const app = new Hono();

app.post("/nango", async (c) => {
  const nango = createNango();

  const rawBody = await c.req.text();
  const isValid = nango.verifyIncomingWebhookRequest(rawBody, c.req.header());

  if (!isValid) {
    return c.json({ success: false, message: "Invalid signature" }, 401);
  }

  const nangoWebhook = JSON.parse(rawBody);
  const result = await enqueueEvent(nangoWebhook);

  if (!result) {
    return c.json(
      { success: false, message: "Cloudflare failed to enqueue this event." },
      502,
    );
  }

  return c.json({ success: true, jobId: result.jobId }, 202);
});

app.onError((error, c) => {
  console.error("/api/v1/webhooks:", error.message);
  return c.json(
    { message: "Unable to fulfill your request at this time." },
    500,
  );
});

export default app;
