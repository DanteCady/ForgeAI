import { createPool, type Pool } from "mysql2/promise";

import { getDatabaseUrl } from "./env";

let pool: Pool | undefined;

/**
 * Shared MySQL pool for Kysely domain queries and Better Auth.
 * Lazy singleton — no connection until first use.
 */
export function getMysqlPool(): Pool {
  if (!pool) {
    pool = createPool({
      uri: getDatabaseUrl(),
      timezone: "Z",
      waitForConnections: true,
      connectionLimit: 10,
    });
  }
  return pool;
}

/** Close pool — used in scripts/tests only. */
export async function closeMysqlPool(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = undefined;
  }
}
