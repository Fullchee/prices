import { afterAll, describe, expect, it } from "vite-plus/test";
import { getPlatformProxy } from "wrangler";
import migration from "#db/migrations/0001_init.sql?raw";
import { countStores } from "#src/server/stores.ts";

describe("countStores", () => {
  const ready = getPlatformProxy<Cloudflare.Env>({ persist: false });

  afterAll(async () => {
    const proxy = await ready;
    await proxy.dispose();
  });

  it("counts the stores the first migration seeds", async () => {
    const { env } = await ready;
    // D1's exec runs one statement per line, so strip comments and join each statement onto one line.
    await env.DB.exec(migration.replaceAll(/--.*$/gmu, "").replaceAll(/\s+/gu, " "));
    await expect(countStores(env.DB)).resolves.toBe(5);
  });
});
