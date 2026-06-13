import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { FileMigrationProvider, Migrator } from "kysely";

import { getDb } from "./client";
import { closeMysqlPool } from "./pool";

const migrationsFolder = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "../migrations"
);

/** Apply pending Kysely domain migrations. */
export async function migrateToLatest(): Promise<void> {
  const db = getDb();
  const migrator = new Migrator({
    db,
    provider: new FileMigrationProvider({
      fs,
      path,
      migrationFolder: migrationsFolder,
    }),
  });

  const { error, results } = await migrator.migrateToLatest();

  results?.forEach((result) => {
    if (result.status === "Success") {
      console.log(`Migration "${result.migrationName}" executed successfully`);
    } else if (result.status === "Error") {
      console.error(`Migration "${result.migrationName}" failed`);
    }
  });

  if (error) {
    throw error;
  }
}

async function main() {
  await migrateToLatest();
  await closeMysqlPool();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
