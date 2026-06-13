import { Kysely, MysqlDialect } from "kysely";

import type { Database } from "./schema/database";
import { getMysqlPool } from "./pool";

let db: Kysely<Database> | undefined;

/** Typed Kysely client for ForgeAI domain tables only. */
export function getDb(): Kysely<Database> {
  if (!db) {
    db = new Kysely<Database>({
      dialect: new MysqlDialect({ pool: getMysqlPool() }),
    });
  }
  return db;
}
