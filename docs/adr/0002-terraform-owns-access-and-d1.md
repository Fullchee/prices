# 2. Terraform owns Access and D1; wrangler owns the Worker

Date: 2026-11-30

## Context

- Cloudflare Access setup was a list of dashboard clicks. Nothing recorded which emails could sign in.
- `wrangler deploy` uploads the Worker's code and also rewrites its settings, bindings and vars.
- If Terraform also managed the Worker, each tool would overwrite the other's changes.

## Decision

- **Terraform (`infra/`) owns the D1 database, the Access app and the Access policy.** It imports the existing database.
- **Wrangler owns the Worker**: code, bindings, vars and the `workers.dev` route. Terraform only reads the Worker to attach Access to it.
- **The Access vars are committed in `wrangler.jsonc`.** `bun run infra:apply` writes them there, so a deploy needs no Terraform state.
- **State stays local and git-ignored.** Everything in it can be imported or recreated.
- **Left manual**: creating the Zero Trust team (it picks a billing plan) and the API token Terraform runs with.

## Consequences

- The Access app and policy rules are reviewed in PRs. The allowed emails stay in a git-ignored `terraform.tfvars`, because the repo is public.
- CI checks `infra/` with `terraform validate` and tflint, but never plans or applies: that needs a Cloudflare token.
- Losing local state means re-importing or recreating the Access app.
