import "dotenv/config";

import { nangoWebhookSchema } from "@workspace/integrations";
import { parsePayload } from "@workspace/queues";

export default {
  async fetch(request, env, ctx): Promise<Response> {
    return new Response("Hello World!");
  },
  async queue(batch, env, ctx): Promise<void> {
    for (const message of batch.messages) {
      const payload = message.body;
      const result = parsePayload(nangoWebhookSchema, payload);

      if (!result.success) {
        console.error(
          `Queue message ${message.id} has an invalid schema:`,
          result.error,
        );

        message.ack();
        continue;
      }

      const { event, jobId } = result;

      try {
        console.log(
          `Processing job ${jobId} from our queue: ${JSON.stringify(event, null, 2)}`,
        );

        switch (event.type) {
          case "auth":
            console.log(`Job ${jobId} is a connection event!`);
            break;

          case "sync":
            console.log(`Job ${jobId} is a sync event!`);
            break;

          case "forward":
            console.log(`Job ${jobId} is a forward event!`);
            break;

          default:
            console.error(`Unknown Nango event:`, event);
            break;
        }
      } catch (error) {
        console.error(`An error occured while processing job ${jobId}:`, error);
        message.retry();
      }
    }
  },
} satisfies ExportedHandler<Env>;
