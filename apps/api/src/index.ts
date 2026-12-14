import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { logger } from "hono/logger";

import { env } from "./lib/env.ts";

import connect from "./routes/connect.ts";
import integrations from "./routes/integrations.ts";
import webhooks from "./routes/webhooks.ts";

const app = new Hono().basePath("/api/v1");

app.use(logger());

app.get("/health", (c) => {
  return c.text("Hello Hono!");
});

app.route('/connect', connect);
app.route('/integrations', integrations);
app.route('/webhooks', webhooks);

serve({
  fetch: app.fetch,
  port: env.PORT
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
});
