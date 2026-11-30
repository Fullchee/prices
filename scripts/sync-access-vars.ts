// Terraform creates the Access app; the Worker needs its audience tag and team domain to check tokens.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

type AccessVars = { ACCESS_AUD: string; ACCESS_TEAM_DOMAIN: string };

type TerraformOutputs = Record<"access_aud" | "access_team_domain", { value: string }>;

/** The Worker vars from `terraform output -json`; outputs.tf names the keys. */
export const accessVarsFrom = (outputs: TerraformOutputs): AccessVars => ({
  ACCESS_AUD: outputs.access_aud.value,
  ACCESS_TEAM_DOMAIN: outputs.access_team_domain.value,
});

/** The wrangler.jsonc text with each Access var set, keeping its comments and layout. */
export function withAccessVars(config: string, vars: AccessVars): string {
  let text = config;

  for (const [name, value] of Object.entries(vars)) {
    const pattern = new RegExp(`("${name}":\\s*)"[^"]*"`, "u");

    if (!pattern.test(text)) throw new Error(`wrangler.jsonc has no "${name}" var to set.`);

    text = text.replace(pattern, (_, key: string) => `${key}${JSON.stringify(value)}`);
  }

  return text;
}

if (import.meta.main) {
  // SAFETY: infra/outputs.tf declares both outputs as strings.
  const outputs = JSON.parse(
    execFileSync("terraform", ["-chdir=infra", "output", "-json"], { encoding: "utf8" }),
  ) as TerraformOutputs;

  const config = readFileSync("wrangler.jsonc", "utf8");

  writeFileSync("wrangler.jsonc", withAccessVars(config, accessVarsFrom(outputs)));
}
