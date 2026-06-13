import "server-only";

import { headers } from "next/headers";

import { getAuth } from "./server";

/** Read session in Server Components / Server Actions. */
export async function getSession() {
  const auth = getAuth();
  if (!auth) return null;

  return auth.api.getSession({
    headers: await headers(),
  });
}

/** Require auth or return null — route guards use this in Phase 3. */
export async function requireSession() {
  const session = await getSession();
  if (!session) {
    return null;
  }
  return session;
}
