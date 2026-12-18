import {
  connect,
  disconnect,
} from "../../lib/integrations/connection/connection.ts";

/* ~ This is a demo ~ */

const onConnect = connect(async ({ tx, ctx }) => {
  const { connectionId, integrationId, name } = ctx;

  try {
    const connection = await tx.connection.create({
      data: {
        connectionId,
        integrationId,
        userId: crypto.randomUUID(),
        workspaceId: crypto.randomUUID(),
        externalId: "elijah@elijahhausman.com",
      },
    });

    return {
      success: true,
      externalId: connection.externalId,
      metadata: {},
    };
  } catch (error) {
    console.error(`An error occured while connecting to ${name}:`, error);

    return {
      success: false,
      message: `Unable to connect to ${name} at this time.`,
    };
  }
});

const onDisconnect = disconnect(async ({ tx, ctx }) => {
  console.log("Boo 👎👎!");
});

export { onConnect, onDisconnect };
