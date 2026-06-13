import { getMigrations } from "better-auth/db";

import { closeMysqlPool } from "@forgeai/db";

import { getAuthOptions } from "./auth-options";

/**
 * Apply Better Auth schema to MySQL via built-in Kysely adapter.
 * @see https://www.better-auth.com/docs/concepts/database
 */
async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set");
  }

  const { runMigrations } = await getMigrations(getAuthOptions());
  await runMigrations();
  console.log("Better Auth migrations applied successfully");
  await closeMysqlPool();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
