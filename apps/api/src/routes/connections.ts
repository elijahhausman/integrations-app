import { queries } from "@workspace/integrations";

import { Hono } from "hono";

const app = new Hono();

app.get("/", async (c) => {
  const connections = await queries.listConnections();

  return c.json(connections, 200);
});

app.onError((error, c) => {
  console.error("api/v1/connections:", error.message);
  return c.json(
    { message: "Unable to fulfill your request at this time." },
    500,
  );
});

export default app;
