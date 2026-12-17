"server only";

import { type NangoTags, getNango } from "@workspace/integrations";

export async function createConnectSession(
  integrationId: string,
  tags: NangoTags,
) {
  /*
    In the future:
    - Check that creating another connection won't excede the users connection limit for that integration, and if it does, return a 409 with a custom message
    - Check if the integrationId matches our supported integrations, and if it doesn't, return a 400 with a custom message
  */

  const requestId = crypto.randomUUID();

  try {
    return await getNango().createConnectSession({
      tags: { ...tags, requestId },
      allowed_integrations: [integrationId],
    });
  } catch (error) {
    throw new Error(`Nango failed to create a reconnect session: ${error}`);
  }
}
