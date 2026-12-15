"server only";

import { nango } from "../lib/index.ts";

export async function createReconnectSession(
  integrationId: string,
  connectionId: string,
) {
  /*
    In the future, check for:
    - If the integration exists or not, and if it doesn't, return a 404 with a custom message
    - If the integration has been deleted, and if so, return a 490 error with a custom message
  */

  try {
    const { data } = await nango.createReconnectSession({
      integration_id: integrationId,
      connection_id: connectionId,
    });

    return { success: true, data };
  } catch (error) {
    console.error(
      `An error occured with Nango while creating a reconnect session: ${error}`,
    );
    return { success: false };
  }
}
