import { integrations } from "../../../generated/integrations.ts";
import type { IntegrationInput } from "../types.ts";

const catalog = new Map<string, IntegrationInput>();

for (const integration of integrations) {
  if (catalog.has(integration.id)) {
    throw new Error(
      `Integration "${integration.id}" was already added to the catalog (duplicate found).`,
    );
  }

  catalog.set(integration.id, integration);
}

function findIntegration(id: string): IntegrationInput | undefined {
  const integration = catalog.get(id);
  return integration;
}

function listIntegrations(): IntegrationInput[] {
  return Array.from(catalog.values());
}

export { findIntegration, listIntegrations };
