import { describe, expect, it } from "vite-plus/test";

import { accessVarsFrom, withAccessVars } from "#scripts/sync-access-vars.ts";

const vars = { ACCESS_AUD: "abc123", ACCESS_TEAM_DOMAIN: "me.cloudflareaccess.com" };

describe("withAccessVars", () => {
  it("sets both vars and keeps comments", () => {
    const config = `{
  "vars": {
    // Filled in by bun run infra:apply.
    "ACCESS_TEAM_DOMAIN": "",
    "ACCESS_AUD": "old",
  },
}`;

    expect(withAccessVars(config, vars)).toBe(`{
  "vars": {
    // Filled in by bun run infra:apply.
    "ACCESS_TEAM_DOMAIN": "me.cloudflareaccess.com",
    "ACCESS_AUD": "abc123",
  },
}`);
  });

  it("fails when a var is missing, so the Worker never deploys without it", () => {
    expect(() => withAccessVars(`{ "vars": { "ACCESS_AUD": "" } }`, vars)).toThrow('no "ACCESS_TEAM_DOMAIN" var');
  });
});

describe("accessVarsFrom", () => {
  it("maps the Terraform outputs to the Worker vars", () => {
    const outputs = {
      access_aud: { value: "abc123" },
      access_team_domain: { value: "me.cloudflareaccess.com" },
    };

    expect(accessVarsFrom(outputs)).toStrictEqual(vars);
  });
});
