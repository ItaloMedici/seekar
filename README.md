# seekar - Work In Progress

TypeScript monorepo managed with Turborepo containing:

- apps/web — Next.js (TypeScript)
- apps/api — Fastify API (TypeScript)
- apps/mcp — Fastify MCP server (TypeScript)
- packages/shared — Shared TypeScript types and interfaces
- packages/queue — BullMQ queue (producers/workers)
- packages/scrapers — Reusable web scraping functions

## Requirements

- Node.js >= 18.17
- pnpm >= 8 (recommended)

## Install

```sh
pnpm install
```

## Root scripts

- dev: run apps in parallel
- build: compile all apps and packages
- start: start apps (after build)

```sh
pnpm dev
pnpm build
pnpm start
```

To run each app/package individually, check their respective `package.json`.

> Note: the `queue` package uses Redis (BullMQ). Without `REDIS_URL`, helpers are exported but won’t connect automatically.

## TypeScript

The root `tsconfig.base.json` is extended by all apps and packages.

## Workspaces

Workspaces are configured with `pnpm-workspace.yaml` and the root `package.json`.
