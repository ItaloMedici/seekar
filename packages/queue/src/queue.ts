// BullMQ queue factory with safe configuration
import { Queue, type QueueOptions } from "bullmq";

type SeekarQueueOptions = Omit<QueueOptions, "connection"> & {
  connection?: QueueOptions["connection"];
};

export function createQueue(
  name = "seekar-jobs",
  options?: SeekarQueueOptions
) {
  const connection =
    options?.connection ??
    (process.env.REDIS_URL ? { url: process.env.REDIS_URL } : undefined);
  if (!connection) {
    // Avoid auto-connecting without REDIS_URL; fail only when called without a connection
    throw new Error(
      "BullMQ: set REDIS_URL or pass options.connection to createQueue"
    );
  }
  return new Queue(name, { ...(options as QueueOptions), connection });
}
