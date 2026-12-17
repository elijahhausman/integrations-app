"server only";

import { getNango } from "@workspace/integrations";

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
    return await getNango().createReconnectSession({
      integration_id: integrationId,
      connection_id: connectionId,
    });
  } catch (error) {
    throw new Error(`Nango failed to create a reconnect session: ${error}`);
  }
}
