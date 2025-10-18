import { createQueue } from "../src/queue";

describe("queue", () => {
  it("throws without REDIS_URL or connection", () => {
    const prev = process.env.REDIS_URL;
    delete process.env.REDIS_URL;
    expect(() => createQueue("test")).toThrow(/REDIS_URL|connection/);
    if (prev) process.env.REDIS_URL = prev;
  });
});
