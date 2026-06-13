import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";

import { getMysqlPool } from "@forgeai/db";

/** Auth config values — documented in .env.example */
export const authConfig = {
  baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
  secret:
    process.env.BETTER_AUTH_SECRET ??
    "dev-only-secret-replace-before-production-min-32-chars",
  trustedOrigins: [
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  ],
};

/** Options object for Better Auth and migration scripts. */
export function getAuthOptions() {
  return {
    baseURL: authConfig.baseURL,
    secret: authConfig.secret,
    trustedOrigins: authConfig.trustedOrigins,
    database: getMysqlPool(),
    emailAndPassword: {
      enabled: true as const,
    },
    plugins: [nextCookies()],
    experimental: {
      joins: true as const,
    },
  };
}

/** Create Better Auth instance. */
export function createAuthInstance() {
  return betterAuth(getAuthOptions());
}

export type AuthInstance = ReturnType<typeof createAuthInstance>;
