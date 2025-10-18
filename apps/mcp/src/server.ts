// Example Fastify MCP server
import Fastify from "fastify";

const PORT = Number(process.env.PORT ?? 5000);

async function buildServer() {
  const app = Fastify({ logger: true });

  app.get("/mcp/health", async () => ({ status: "ok" }));

  app.post("/mcp/echo", async (req, reply) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    return reply.send({ received: body });
  });

  app.get("/", async () => ({ name: "seekar mcp", version: "0.1.0" }));

  return app;
}

buildServer()
  .then((app) => app.listen({ port: PORT, host: "0.0.0.0" }))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
