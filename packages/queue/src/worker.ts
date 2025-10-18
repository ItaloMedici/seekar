// Minimal worker to process BullMQ jobs
import { Worker, type Processor, type WorkerOptions } from "bullmq";

type SeekarWorkerOptions = Omit<WorkerOptions, "connection"> & {
  connection?: WorkerOptions["connection"];
};

export function createWorker<T = unknown>(
  name: string,
  processor: Processor<T, unknown>,
  options?: SeekarWorkerOptions
) {
  const connection =
    options?.connection ??
    (process.env.REDIS_URL ? { url: process.env.REDIS_URL } : undefined);
  if (!connection) {
    throw new Error(
      "BullMQ: set REDIS_URL or pass options.connection to createWorker"
    );
  }
  return new Worker<T, unknown>(name, processor, {
    ...(options as WorkerOptions),
    connection,
  });
}
