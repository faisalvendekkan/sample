import { createApp } from "./app";
import { env } from "./config/env";
import { testConnection } from "./config/db";
import { logger } from "./utils/logger";

async function main(): Promise<void> {
  await testConnection();
  logger.info("Database connection OK.");

  const app = createApp();

  app.listen(env.port, () => {
    logger.info(`Abilix CRM API listening on port ${env.port} (${env.nodeEnv})`);
  });

  // Background automation job worker (MySQL-based queue) is added in Phase 3.
}

main().catch((error) => {
  logger.error("Failed to start server", error);
  process.exit(1);
});
