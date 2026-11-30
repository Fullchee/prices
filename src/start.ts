import { env } from "cloudflare:workers";
import { createMiddleware, createStart } from "@tanstack/react-start";
import { getRequest, setResponseStatus } from "@tanstack/react-start/server";
import { isAllowed, remoteKeySet } from "#src/server/access.ts";

// Pages are a static shell, so server functions are the only way to reach the database.
const requireAccess = createMiddleware({ type: "function" }).server(async ({ next }) => {
  if (!(await isAllowed(getRequest(), env, remoteKeySet))) {
    setResponseStatus(401);
    throw new Error("Sign in through Cloudflare Access");
  }

  return next();
});

export const startInstance = createStart(() => ({ functionMiddleware: [requireAccess] }));
