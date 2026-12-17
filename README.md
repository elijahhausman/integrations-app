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

- Thats a lot

12/15/26:

- Created the initial structure for defining integrations, tools, and syncs.
- Started to work on the Nango webhook worker that processes webhooks from the queue, including logic for auth, sync, and forward events. This included creating queries for creating, finding, listing, and deleting connections from our database. This work continues into 12/16/26.

12/16/26:

-
