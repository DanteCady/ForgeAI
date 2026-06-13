"use client";

import { createAuthClient } from "better-auth/react";

/**
 * Client-side Better Auth — use in login/register UI (Phase 3).
 * @see https://www.better-auth.com/docs/installation
 */
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
});

export const { signIn, signUp, signOut, useSession } = authClient;
