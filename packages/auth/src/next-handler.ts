import { NextResponse } from "next/server";
import { toNextJsHandler } from "better-auth/next-js";

import { getAuth } from "./server";

const disabledBody = {
  message:
    "Auth not configured. Copy .env.example to .env, run pnpm db:up, then pnpm auth:migrate.",
};

/** Create Next.js App Router handlers for /api/auth/[...all] */
export function createAuthApiHandlers() {
  function disabledResponse() {
    return NextResponse.json(disabledBody, { status: 503 });
  }

  function getHandler() {
    const auth = getAuth();
    return auth ? toNextJsHandler(auth) : null;
  }

  return {
    GET(request: Request) {
      const handler = getHandler();
      return handler ? handler.GET(request) : disabledResponse();
    },
    POST(request: Request) {
      const handler = getHandler();
      return handler ? handler.POST(request) : disabledResponse();
    },
    PATCH(request: Request) {
      const handler = getHandler();
      return handler ? handler.PATCH(request) : disabledResponse();
    },
    PUT(request: Request) {
      const handler = getHandler();
      return handler ? handler.PUT(request) : disabledResponse();
    },
    DELETE(request: Request) {
      const handler = getHandler();
      return handler ? handler.DELETE(request) : disabledResponse();
    },
  };
}
