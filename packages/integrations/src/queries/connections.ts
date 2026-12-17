import { usePrisma, ConnectionStatus } from "@workspace/database";

interface IConnection {
  id: string;
  integrationId: string;
  connectionId: string;
  userId: string;
  workspaceId: string;
}

interface IFindConnectionProps {
  integrationId: string;
  userId: string;
  workspaceId: string;
  externalId: string;
}

interface ICreateConnectionProps {
  connectionId: string;
  integrationId: string;
  userId: string;
  workspaceId: string;
  externalId: string;
  metadata: Record<string, string>;
}

const upsertConnection = usePrisma<ICreateConnectionProps, void>(
  async (tx, args) => {
    const {
      connectionId,
      integrationId,
      userId,
      workspaceId,
      externalId,
      metadata,
    } = args;

    await tx.connection.upsert({
      where: {
        connectionId,
      },
      create: {
        connectionId: connectionId,
        integrationId: integrationId,
        userId,
        workspaceId,
        externalId: externalId,
        metadata,
        status: ConnectionStatus.CONNECTED,
      },
      update: {
        externalId: externalId,
        metadata,
        status: ConnectionStatus.CONNECTED,
        deletedAt: null,
      },
    });
  },
);

const findConnection = usePrisma<IFindConnectionProps, IConnection | null>(
  async (tx, args) => {
    const { integrationId, userId, workspaceId, externalId } = args;

    return await tx.connection.findFirst({
      where: {
        integrationId,
        userId,
        workspaceId,
        externalId,
        status: {
          in: [ConnectionStatus.CONNECTED, ConnectionStatus.REAUTH_REQUIRED],
        },
      },
      select: {
        id: true,
        integrationId: true,
        connectionId: true,
        userId: true,
        workspaceId: true,
      },
    });
  },
);

const listConnections = usePrisma<undefined, IConnection[]>(async (tx) => {
  return await tx.connection.findMany({
    select: {
      id: true,
      integrationId: true,
      connectionId: true,
      userId: true,
      workspaceId: true,
    },
  });
});

const deleteConnection = usePrisma<{ connectionId: string }, void>(
  async (tx, args) => {
    tx.connection.updateMany({
      where: {
        connectionId: args.connectionId,
      },
      data: {
        status: ConnectionStatus.DELETED,
        deletedAt: new Date(),
      },
    });

    tx.cursor.deleteMany({
      where: {
        connectionId: args.connectionId,
      },
    });
  },
);

export { upsertConnection, findConnection, listConnections, deleteConnection };
