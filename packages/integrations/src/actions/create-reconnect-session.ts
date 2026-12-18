"server only";

import { createNango } from "../lib/nango/nango.ts";

export async function createReconnectSession(
  integrationId: string,
  connectionId: string,
) {
  const nango = createNango();

  /*
    In the future, check for:
    - If the integration exists or not, and if it doesn't, return a 404 with a custom message
    - If the integration has been deleted, and if so, return a 490 error with a custom message
  */

  try {
    return await nango.createReconnectSession({
      integration_id: integrationId,
      connection_id: connectionId,
    });
  } catch (error) {
    console.error(`Nango failed to create a reconnect session:`, error);
  }
}
