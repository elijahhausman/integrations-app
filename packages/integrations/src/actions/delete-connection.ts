"server only";

import { queries } from "../index.ts";
import { createNango } from "../lib/nango/nango.ts";

export async function deleteConnection(
  integrationId: string,
  connectionId: string,
) {
  const nango = createNango();

  await nango.deleteConnection(integrationId, connectionId);
  await queries.deleteConnection({ connectionId });
}
