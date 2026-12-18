### Elijah's development log

12/7/26:

- Created a simple Cloudflare worker (named sync) that logs messages to the console when you visit it in the browser (for testing)
- The worker logs the body of different queue items that I put into it's queue through the Cloudflare dashboard

12/8/26:

- Created the initial Hono API app alongside the `/lib` folder, which holds the shared schemas (including .env schemas), middleware, and queue logic
- Created the `/messages` API route so you can publish single messages or batch messages to the queue for testing
- Updated the sync worker to be binded to a queue, so that it can log messages from the queue as it processes them

12/9/26:

- Turned the project into a turbo monorepo, which has the apps folder and the packages folder. The apps folder is where the API and Cloudflare workers live, and the packages folder is where the shared schemas, integration logic, and shared tsconfig live
- Updated the sync worker to parse the event its processing against a schema (currently the `nangoWebhookSchema`, based on a shared utility) for type-safety and so that invalid events are ignored. Also made it so that the worker logs specific fields of the Nango event to the console for debugging
- Deleted the initial `/messages` API route that was used for testing
- Made it so that pnpm targets ARM64 packages instead of WIN64 packages
- Published the initial commit to GitHub
- Created this initial log

12/14/26:

- Take a look at the commits if you really want to see what happened (I'm not trying changes from a 14 hr coding session, lol).

12/15/26:

- Created the initial structure for defining integrations, tools, and syncs.
- Started to work on the Nango webhook worker that processes webhooks from the queue, including logic for auth, sync, and forward events. This included creating queries for creating, finding, listing, and deleting connections from our database. This is a multi-day project.

12/16/26:

- Continued building the new integration package structure, specifically on the schemas/types side for validation before deploying to places like cloudflare workers or future S3 buckets. Running `pnpm run build` and `tsc` will now result in all of the tools, syncs, and integrations being validated against the intended structure, and any missing or extra fields will be flagged (and cause the build to fail).

12/17/26:

- Completed all of the changes to the `@workspace/integrations` package that I've been working on incrementally since the 15th. This included the demo Outlook integration, the `/lib` folder structure, and the `generate-catalog.ts` script.
- Created the initial queue logic for jobs- this included creating the schema in the `@workspace/database` package and build the utils and queries inside of the queues package. Further work needs to be done to make it accessible to the api and more queries need to be made to make it useful and accessible.
- Began to implement these changes into the Cloudflare nango-worker to see if these changes worked on a seperate developer environment in the cloud. The nango-worker can now call Outlook's `onConnect` and `onDisconnect` functions based on incoming webhooks from Nango (staging environment).

12/18/26:

- Removed the .railway config because the project won't be using Railway anymore
- Updated all of the `@workspace/config` tsconfig settings to reflect what the project actually uses (a lot of the settings I left because I didn't know what they did, but after learning what they did, I removed all the ones that wern't needed and moved around the variables to make sense for this project). I also updated all `tsconfig.json` files to include their `$schema` url at the top of each file.
- Updated the project so all environment variables are configured per-project instead of being stored at the global root. The api app validates environment variables using zod in a `env.ts` file, and Cloudflare validates environment variables during its build and against its `wrangler.jsonc` file. All `env.ts` files have been removed from individual packages, and all variables have been listed as dependencies for tasks in the `turbo.json` file. Any package that exports a client, such as `nango` or `prisma`, now do so with a factory builder function so that environment variables aren't flagged as missing during builds. They are still checked before initializing clients.
- Renamed the `type` command to `typecheck` to reflect what it actually does.
- Changed the output from the `generate-catalog.ts` script to look good in the terminal alongside the `tsc --noEmit` build output logs.
