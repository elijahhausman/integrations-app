import { nangoWebhookSchema } from "@workspace/integrations";
import { parsePayload, startJob } from "@workspace/queues";

import { handleConnection } from "./lib/auth";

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
        await startJob({
          jobId,
          queueId: "nango-queue",
          messageId: message.id,
          payload: event,
        });

        switch (event.type) {
          case "auth":
            handleConnection(event);
            break;

          case "sync":
            console.log(`Job ${jobId} is a sync event!`);
            break;

          default:
            console.error(`Unhandled event:`, event);
            break;
        }
      } catch (error) {
        console.error(`An error occured while processing job ${jobId}:`, error);
        message.retry();
      }
    }
  },
} satisfies ExportedHandler<Env>;
