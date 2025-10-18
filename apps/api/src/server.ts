// Example Fastify API server
import Fastify from "fastify";

const PORT = Number(process.env.PORT ?? 4000);

async function buildServer() {
  const app = Fastify({ logger: true });

  // Healthcheck route
  app.get("/health", async () => ({ status: "ok" }));

  // Root route
  app.get("/", async () => ({ name: "seekar api", version: "0.1.0" }));

  return app;
}

buildServer()
  .then((app) => app.listen({ port: PORT, host: "0.0.0.0" }))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
