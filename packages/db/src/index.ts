/**
 * @forgeai/db — Kysely domain data layer.
 * Auth tables: Better Auth CLI. Domain tables: Kysely migrations here.
 */
export { getDb } from "./client";
export { getMysqlPool, closeMysqlPool } from "./pool";
export { getDatabaseUrl, isDatabaseConfigured } from "./env";
export type { Database } from "./schema/database";
export type { UserProfileTable } from "./schema/user-profile";
