import type { UserProfileTable } from "./user-profile";

/**
 * ForgeAI domain database schema (Kysely).
 * Auth tables (user, session, account, verification) are owned by Better Auth CLI.
 */
export interface Database {
  user_profile: UserProfileTable;
}
