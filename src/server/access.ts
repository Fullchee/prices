import { createRemoteJWKSet, jwtVerify } from "jose";
import type { JWTVerifyGetKey } from "jose";

export type AccessEnv = {
  ACCESS_TEAM_DOMAIN: string;
  ACCESS_AUD: string;
};

export type KeySetFor = (teamDomain: string) => JWTVerifyGetKey;

const remoteKeySets = new Map<string, JWTVerifyGetKey>();

export const remoteKeySet: KeySetFor = (teamDomain) => {
  let keySet = remoteKeySets.get(teamDomain);

  if (!keySet) {
    keySet = createRemoteJWKSet(new URL(`https://${teamDomain}/cdn-cgi/access/certs`));
    remoteKeySets.set(teamDomain, keySet);
  }

  return keySet;
};

async function isSignedIn(request: Request, env: AccessEnv, keySetFor: KeySetFor) {
  const token = request.headers.get("Cf-Access-Jwt-Assertion");

  if (!token || !env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD) return false;

  try {
    await jwtVerify(token, keySetFor(env.ACCESS_TEAM_DOMAIN), {
      issuer: `https://${env.ACCESS_TEAM_DOMAIN}`,
      audience: env.ACCESS_AUD,
    });

    return true;
  } catch {
    return false;
  }
}

// Cloudflare routes a request to the Worker only by its real hostname, so a localhost URL means the dev server.
function isLocalDev(url: URL) {
  return url.hostname === "localhost" || url.hostname === "127.0.0.1";
}

// Access guards the public hostname, but preview URLs and a misconfigured app can skip it, so the Worker checks the token too.
export async function isAllowed(request: Request, env: AccessEnv, keySetFor: KeySetFor) {
  return isLocalDev(new URL(request.url)) || isSignedIn(request, env, keySetFor);
}
