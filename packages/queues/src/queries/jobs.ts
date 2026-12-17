import { JobStatus, type Prisma, usePrisma } from "@workspace/database";

interface ICreateJob {
  jobId: string;
  payload: Prisma.InputJsonValue;
}

interface IStartJob extends ICreateJob {
  queueId: string;
  messageId: string;
}

const createJob = usePrisma<ICreateJob, void>(async (tx, args) => {
  const { jobId, payload } = args;

  await tx.job.upsert({
    where: { id: jobId },
    create: {
      payload,
    },
    update: {
      payload,
    },
  });
});

const startJob = usePrisma<IStartJob, void>(async (tx, args) => {
  const { jobId, queueId, messageId, payload } = args;

  await tx.job.upsert({
    where: { id: jobId },
    create: {
      queueId,
      cloudflareMessageId: messageId,
      payload,
      status: JobStatus.PROCESSING,
    },
    update: {
      queueId,
      cloudflareMessageId: messageId,
      payload,
      status: JobStatus.PROCESSING,
    },
  });
});

export { createJob, startJob };
