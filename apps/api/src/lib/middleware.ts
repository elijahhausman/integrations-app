import { createMiddleware } from "hono/factory";

import { env } from "./env.ts";

export const requireAuth = createMiddleware(async (c, next) => {
  const header = c.req.header("Authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token || token.trim() === "") {
    return c.json(
      { success: false, message: "You are missing an authentication token." },
      401,
    );
  }

  const accessToken = env.API_ACCESS_TOKEN;

  if (accessToken !== token) {
    return c.json(
      { success: false, message: "You are unauthorized to use this API." },
      401,
    );
  }

  await next();
});
