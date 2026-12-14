import { nango } from "@workspace/integrations";

import { Hono } from "hono";

const app = new Hono();

const integrations = [
  {
    id: "google-mail",
    name: "Gmail",
    description: "Connect your emails and communication style",
    limit: 3,
    scopes: ["Outlook.Mail"],
  },
  {
    id: "notion",
    name: "Notion",
    description: "Import your knowledge bases and internal systems",
    limit: 3,
    scopes: ["Notion.Read"],
  },
];

app.get("/", async (c) => {
  return c.json(integrations, 200);
});

app.get("/:id", async (c) => {
  const id = c.req.param("id");
  const integration = integrations.find((item) => item.id === id);

  if (!integration) {
    return c.text(`Integration "${id}" not found.`, 404);
  };

  return c.json(integration, 200);
});

app.onError((error, c) => {
  console.error("api/v1/integrations:", error.message);
  return c.json({ message: "Unable to fulfill your request at this time." }, 500);
});

export default app;
