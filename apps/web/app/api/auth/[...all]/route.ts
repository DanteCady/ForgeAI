import { createAuthApiHandlers } from "@forgeai/auth/next-handler";

/** Better Auth catch-all — /api/auth/* */
const handlers = createAuthApiHandlers();

export const GET = handlers.GET;
export const POST = handlers.POST;
export const PATCH = handlers.PATCH;
export const PUT = handlers.PUT;
export const DELETE = handlers.DELETE;
