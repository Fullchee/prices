import { createRemoteJWKSet, jwtVerify } from "jose";
import type { JWTVerifyGetKey } from "jose";

export type Env = {
  DB: D1Database;
  ACCESS_TEAM_DOMAIN: string;
  ACCESS_AUD: string;
};

type KeySetFor = (env: Env) => JWTVerifyGetKey;

const remoteKeySets = new Map<string, JWTVerifyGetKey>();

const accessKeySet: KeySetFor = (env) => {
  let keySet = remoteKeySets.get(env.ACCESS_TEAM_DOMAIN);

  if (!keySet) {
    keySet = createRemoteJWKSet(new URL(`https://${env.ACCESS_TEAM_DOMAIN}/cdn-cgi/access/certs`));
    remoteKeySets.set(env.ACCESS_TEAM_DOMAIN, keySet);
  }

  return keySet;
};

// Access guards the public hostname, but preview URLs and a misconfigured app can skip it, so the Worker checks the token too.
async function isSignedIn(request: Request, env: Env, keySetFor: KeySetFor) {
  const token = request.headers.get("Cf-Access-Jwt-Assertion");

  if (!token || !env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD) return false;

  try {
    await jwtVerify(token, keySetFor(env), {
      issuer: `https://${env.ACCESS_TEAM_DOMAIN}`,
      audience: env.ACCESS_AUD,
    });

    return true;
  } catch {
    return false;
  }
}

// Cloudflare routes a request to this Worker only by its real hostname, so a localhost URL means `wrangler dev`.
function isLocalDev(url: URL) {
  return url.hostname === "localhost" || url.hostname === "127.0.0.1";
}

async function health(env: Env) {
  const row = await env.DB.prepare("SELECT count(*) AS stores FROM stores").first<{ stores: number }>();

  return Response.json({ ok: true, stores: row?.stores ?? 0 });
}

export function createWorker(keySetFor: KeySetFor) {
  return {
    async fetch(request: Request, env: Env) {
      const url = new URL(request.url);

      if (!isLocalDev(url) && !(await isSignedIn(request, env, keySetFor))) {
        return Response.json({ error: "Sign in through Cloudflare Access" }, { status: 401 });
      }

      if (url.pathname === "/api/health") return health(env);

      return Response.json({ error: "Not found" }, { status: 404 });
    },
  };
}

export default createWorker(accessKeySet);
