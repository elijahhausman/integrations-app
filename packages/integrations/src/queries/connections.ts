import { usePrisma } from "@workspace/database";

interface IConnection {
  id: string;
  integrationId: string;
  connectionId: string;
  userId: string;
  workspaceId: string;
}

const getConnections = usePrisma(
  async (tx, args): Promise<IConnection[]> => {
    const connections = await tx.connection.findMany({
      select: {
        id: true,
        integrationId: true,
        connectionId: true,
        userId: true,
        workspaceId: true,
      }
    });

    return connections;
  }
);

export { getConnections };
