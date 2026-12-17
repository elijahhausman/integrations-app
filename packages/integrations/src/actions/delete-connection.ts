"server only";

import { getNango, queries } from "@workspace/integrations";

export async function deleteConnection(
  integrationId: string,
  connectionId: string,
) {
  await getNango().deleteConnection(integrationId, connectionId);
  await queries.deleteConnection({ connectionId });
}
