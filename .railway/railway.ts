import {
  defineRailway,
  project,
  group,
  service,
  empty,
  postgres,
  redis,
  volume,
} from "railway/iac";

export default defineRailway((ctx) => {
  const isProduction = ctx.environment === "production";
  const region = "us-east4-eqdc4a";

  const database = postgres("postgres", { region });
  const cache = redis("redis", { region });
  const workerData = volume("sync-volume", { region })

  const api = service("api", {
    source: empty(),

    build: "pnpm --filter api build",
    start: "pnpm --filter api start",

    healthcheck: "/api/v1/health",

    env: {
      NODE_ENV: isProduction ? "production" : "staging",
      DATABASE_URL: database.env.DATABASE_URL,
      REDIS_URL: cache.env.REDIS_URL,
    },
  });

  const worker = service("sync-worker", {
    source: empty(),

    build: "pnpm --filter sync build",
    start: "pnpm --filter sync start",

    volumeMounts: {
      "/data": workerData 
    },

    env: {
      NODE_ENV: isProduction ? "production" : "staging",
      DATABASE_URL: database.env.DATABASE_URL,
      REDIS_URL: cache.env.REDIS_URL,
    },
  });

  const web = service("web", {
    source: empty(),

    build: "pnpm --filter web build",
    start: "pnpm --filter web start",

    env: {
      NODE_ENV: isProduction ? "production" : "staging",
      NEXT_PUBLIC_API_URL: api.env.RAILWAY_PRIVATE_DOMAIN,
    },
  });

  const backend = group("Backend", [
    api,
    worker,
    database,
    cache
  ]);

  return project("integrations-app", {
    resources: [backend, web],
  });
});
