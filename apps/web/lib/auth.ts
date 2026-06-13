/**
 * Better Auth CLI/config entry — exports auth instance for tooling.
 * App routes use getAuth() from @forgeai/auth/server instead.
 */
import { getAuth } from "@forgeai/auth/server";

const auth = getAuth();
if (!auth) {
  throw new Error(
    "Auth not configured. Set DATABASE_URL and BETTER_AUTH_SECRET in .env"
  );
}

export { auth };
