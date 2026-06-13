import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { closeMysqlPool } from "@forgeai/db";

import { getAuthOptions } from "./auth-options";

/**
 * Load getMigrations — not re-exported from better-auth/db public entry in v1.6.
 * @see https://www.better-auth.com/docs/concepts/database
 */
async function loadGetMigrations() {
  const require = createRequire(import.meta.url);
  const entry = require.resolve("better-auth");
  const pkgDir = path.join(path.dirname(entry), "..");
  const moduleUrl = pathToFileURL(
    path.join(pkgDir, "dist/db/get-migration.mjs")
  ).href;
  const mod = (await import(moduleUrl)) as {
    getMigrations: (config: ReturnType<typeof getAuthOptions>) => Promise<{
      runMigrations: () => Promise<void>;
    }>;
  };
  return mod.getMigrations;
}

/** Apply Better Auth schema to MySQL via built-in Kysely adapter. */
async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set");
  }

  const getMigrations = await loadGetMigrations();
  const { runMigrations } = await getMigrations(getAuthOptions());
  await runMigrations();
  console.log("Better Auth migrations applied successfully");
  await closeMysqlPool();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
