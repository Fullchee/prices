import { SignJWT, createLocalJWKSet, exportJWK, generateKeyPair } from "jose";
import { afterAll, describe, expect, it } from "vite-plus/test";
import { getPlatformProxy } from "wrangler";
import migration from "#db/migrations/0001_init.sql?raw";
import { createWorker } from "#src/worker/index.ts";
import type { Env } from "#src/worker/index.ts";

const TEAM = "test-team.cloudflareaccess.com";
const AUD = "test-audience";

async function setUp() {
  const proxy = await getPlatformProxy<Env>({ persist: false });
  const { privateKey, publicKey } = await generateKeyPair("RS256");
  const jwks = { keys: [{ ...(await exportJWK(publicKey)), alg: "RS256", kid: "test" }] };
  const worker = createWorker(() => createLocalJWKSet(jwks));
  const env: Env = { DB: proxy.env.DB, ACCESS_TEAM_DOMAIN: TEAM, ACCESS_AUD: AUD };
  // D1's exec runs one statement per line, so strip comments and join each statement onto one line.
  await env.DB.exec(migration.replaceAll(/--.*$/gmu, "").replaceAll(/\s+/gu, " "));

  async function token(audience: string) {
    return new SignJWT({ email: "me@example.com" })
      .setProtectedHeader({ alg: "RS256", kid: "test" })
      .setIssuer(`https://${TEAM}`)
      .setAudience(audience)
      .setExpirationTime("5m")
      .sign(privateKey);
  }

  async function get(path: string, jwt?: string, requestEnv = env) {
    const headers = new Headers();

    if (jwt) headers.set("Cf-Access-Jwt-Assertion", jwt);

    return worker.fetch(new Request(`https://prices.test${path}`, { headers }), requestEnv);
  }

  return { proxy, worker, env, token, get };
}

describe("worker API", () => {
  const ready = setUp();

  afterAll(async () => {
    const { proxy } = await ready;
    await proxy.dispose();
  });

  it("rejects a request with no Access token", async () => {
    const { get } = await ready;
    const response = await get("/api/health");
    expect(response.status).toBe(401);
  });

  it("rejects a token signed for another app", async () => {
    const { get, token } = await ready;
    const response = await get("/api/health", await token("another-app"));
    expect(response.status).toBe(401);
  });

  it("rejects every request until Access is configured", async () => {
    const { get, token, env } = await ready;
    const response = await get("/api/health", await token(AUD), { ...env, ACCESS_AUD: "" });
    expect(response.status).toBe(401);
  });

  it("reports the seeded stores on /api/health once signed in", async () => {
    const { get, token } = await ready;
    const response = await get("/api/health", await token(AUD));
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toStrictEqual({ ok: true, stores: 5 });
  });

  it("lets wrangler dev on localhost through without a token", async () => {
    const { worker, env } = await ready;
    const response = await worker.fetch(new Request("http://localhost:8787/api/health"), env);
    expect(response.status).toBe(200);
  });

  it("lets wrangler dev on 127.0.0.1 through without a token", async () => {
    const { worker, env } = await ready;
    const response = await worker.fetch(new Request("http://127.0.0.1:8787/api/health"), env);
    expect(response.status).toBe(200);
  });

  it("returns 404 for an unknown API path", async () => {
    const { get, token } = await ready;
    const response = await get("/api/nope", await token(AUD));
    expect(response.status).toBe(404);
  });
});
