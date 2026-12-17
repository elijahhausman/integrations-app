import { findIntegration, listIntegrations } from "@workspace/integrations";
import { Hono } from "hono";

const app = new Hono();

app.get("/", async (c) => {
  const integrations = listIntegrations();
  return c.json(integrations, 200);
});

app.get("/:id", async (c) => {
  const id = c.req.param("id");
  const integration = findIntegration(id);

  if (!integration) {
    return c.text(`Integration "${id}" hasn't been implemented yet.`, 404);
  }

  return c.json(integration, 200);
});

app.onError((error, c) => {
  console.error("api/v1/integrations:", error.message);
  return c.json(
    { message: "Unable to fulfill your request at this time." },
    500,
  );
});

export default app;
