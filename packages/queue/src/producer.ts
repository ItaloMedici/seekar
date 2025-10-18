// Utility producer to enqueue jobs
import type { JobsOptions } from "bullmq";
import { createQueue } from "./queue";

export async function enqueue<T = unknown>(
  name: string,
  data: T,
  opts?: JobsOptions
) {
  const q = createQueue(name);
  const job = await q.add(name, data, opts);
  return job.id;
}
