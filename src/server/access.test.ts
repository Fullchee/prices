import { SignJWT, createLocalJWKSet, exportJWK, generateKeyPair } from "jose";
import { describe, expect, it } from "vite-plus/test";
import { isAllowed } from "#src/server/access.ts";
import type { AccessEnv } from "#src/server/access.ts";

const TEAM = "test-team.cloudflareaccess.com";
const AUD = "test-audience";
const env: AccessEnv = { ACCESS_TEAM_DOMAIN: TEAM, ACCESS_AUD: AUD };

async function setUp() {
  const { privateKey, publicKey } = await generateKeyPair("RS256");
  const jwks = { keys: [{ ...(await exportJWK(publicKey)), alg: "RS256", kid: "test" }] };
  const localKeySet = () => createLocalJWKSet(jwks);

  async function token(audience: string) {
    return new SignJWT({ email: "me@example.com" })
      .setProtectedHeader({ alg: "RS256", kid: "test" })
      .setIssuer(`https://${TEAM}`)
      .setAudience(audience)
      .setExpirationTime("5m")
      .sign(privateKey);
  }

  async function allowed(url: string, jwt?: string, requestEnv = env) {
    const headers = new Headers();

    if (jwt) headers.set("Cf-Access-Jwt-Assertion", jwt);

    return isAllowed(new Request(url, { headers }), requestEnv, localKeySet);
  }

  return { token, allowed };
}

describe("isAllowed", () => {
  const ready = setUp();

  it("rejects a request with no Access token", async () => {
    const { allowed } = await ready;
    await expect(allowed("https://prices.test/_serverFn/x")).resolves.toBe(false);
  });

  it("rejects a token signed for another app", async () => {
    const { allowed, token } = await ready;
    await expect(allowed("https://prices.test/_serverFn/x", await token("another-app"))).resolves.toBe(false);
  });

  it("rejects every request until Access is configured", async () => {
    const { allowed, token } = await ready;
    const unconfigured = { ...env, ACCESS_AUD: "" };
    await expect(allowed("https://prices.test/_serverFn/x", await token(AUD), unconfigured)).resolves.toBe(false);
  });

  it("accepts a token signed for this app", async () => {
    const { allowed, token } = await ready;
    await expect(allowed("https://prices.test/_serverFn/x", await token(AUD))).resolves.toBe(true);
  });

  it("lets the dev server on localhost through without a token", async () => {
    const { allowed } = await ready;
    await expect(allowed("http://localhost:5173/_serverFn/x")).resolves.toBe(true);
  });

  it("lets the dev server on 127.0.0.1 through without a token", async () => {
    const { allowed } = await ready;
    await expect(allowed("http://127.0.0.1:5173/_serverFn/x")).resolves.toBe(true);
  });
});
