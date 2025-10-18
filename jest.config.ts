import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>"],
  moduleNameMapper: {
    "^@seekar/shared(.*)$": "<rootDir>/packages/shared/src$1",
    "^@seekar/queue(.*)$": "<rootDir>/packages/queue/src$1",
    "^@seekar/scrapers(.*)$": "<rootDir>/packages/scrapers/src$1",
  },
  projects: [
    "<rootDir>/packages/shared",
    "<rootDir>/packages/queue",
    "<rootDir>/packages/scrapers",
    "<rootDir>/apps/api",
    "<rootDir>/apps/mcp",
    "<rootDir>/apps/web",
  ],
};

export default config;
