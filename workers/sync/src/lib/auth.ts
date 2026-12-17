import { type NangoConnection, findIntegration } from "@workspace/integrations";

async function onConnection(event: NangoConnection) {
  if (!event.success) {
    return;
  }

  const { connectionId, providerConfigKey: integrationId } = event;
  const integration = findIntegration(
    integrationId === "gmail" ? "outlook" : integrationId,
  );

  if (!integration) {
    console.error(
      `Integration "${integrationId}" hasen't been implemented yet.`,
    );
    return;
  }

  try {
    const result = await integration.onConnect({
      connectionId,
      integrationId,
      name: integration.name,
      scopes: integration.scopes,
    });

    if (!result.success) {
      console.error(result.message);
      return;
    }

    console.log(result.externalId);
  } catch (error) {}
}

function onRefresh(event: NangoConnection) {}

function onOverride(event: NangoConnection) {}

async function onDeletion(event: NangoConnection) {
  if (!event.success) {
    return;
  }

  const { connectionId, providerConfigKey: integrationId } = event;
  const integration = findIntegration(
    integrationId === "gmail" ? "outlook" : integrationId,
  );

  if (!integration) {
    console.error(
      `Integration "${integrationId}" hasen't been implemented yet.`,
    );
    return;
  }

  await integration.onDisconnect({
    connectionId,
    integrationId,
  });
}

function handleConnection(event: NangoConnection) {
  switch (event.operation) {
    case "creation":
      onConnection(event);
      break;

    case "refresh":
      onRefresh(event);
      break;

    case "override":
      onOverride(event);
      break;

    case "deletion":
      onDeletion(event);
      break;

    default:
      console.error(`Unhandled connection event:`, event);
      break;
  }
}

export { handleConnection };
