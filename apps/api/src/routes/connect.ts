import {
  createConnectSession,
  createReconnectSession,
  connectSessionSchema,
  reconnectSessionSchema,
} from "@workspace/integrations";

import { sValidator } from "@hono/standard-validator";
import { Hono } from "hono";

const app = new Hono();

app.post("/", sValidator("json", connectSessionSchema), async (c) => {
  const connectSession = c.req.valid("json");
  const { tags, integrationId } = connectSession;

  const result = await createConnectSession(integrationId, tags);

  if (!result.success) {
    return c.json(
      { success: false, message: "Unable to create your connect session." },
      500,
    );
  }

  return c.json({ success: true, data: result.data }, 201);
});

app.post(
  "/reconnect",
  sValidator("json", reconnectSessionSchema),
  async (c) => {
    const reconnectSession = c.req.valid("json");
    const { integrationId, connectionId } = reconnectSession;

    const result = await createReconnectSession(integrationId, connectionId);

    if (!result.success) {
      return c.json(
        { success: false, message: "Unable to create your reconnect session." },
        500,
      );
    }

    return c.json({ success: true, data: result.data }, 201);
  },
);

app.onError((error, c) => {
  console.error("[api/v1/connect]:", error.message);
  return c.json(
    { message: "Unable to fulfill your request at this time." },
    500,
  );
});

export default app;
