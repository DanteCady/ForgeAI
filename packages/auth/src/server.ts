import "server-only";

import { createAuthInstance, type AuthInstance } from "./auth-options";

let authInstance: AuthInstance | null | undefined;

/**
 * Lazy Better Auth server — identity only.
 * Career data lives in user_profile (@forgeai/db), not on auth user.
 *
 * @see https://www.better-auth.com/docs
 */
export function getAuth(): AuthInstance | null {
  if (authInstance !== undefined) {
    return authInstance;
  }

  if (process.env.AUTH_ENABLED === "false" || !process.env.DATABASE_URL) {
    authInstance = null;
    return authInstance;
  }

  authInstance = createAuthInstance();
  return authInstance;
}

export { authConfig, getAuthOptions, createAuthInstance } from "./auth-options";
export type { AuthInstance } from "./auth-options";
