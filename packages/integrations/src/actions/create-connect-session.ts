"server only";

import { type NangoTags, nango } from "../lib/index.ts";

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
    const { data } = await nango.createConnectSession({
      tags: { ...tags, requestId },
      allowed_integrations: [integrationId],
    });

    return { success: true, data };
  } catch (error) {
    console.error(
      `An error occured with Nango while creating a reconnect session: ${error}`,
    );
    return { success: false };
  }
}
