---
id: TASK-15
title: Set up Cloudflare Access with Terraform
status: To Do
assignee: []
created_date: '2026-11-30T14:13:42Z'
updated_date: '2026-12-29T17:21:34Z'
field_updated_at:
  content: '2026-12-29T17:21:34.917Z'
labels:
  - ready-for-human
dependencies: []
references:
  - https://github.com/Fullchee/prices/issues/15
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The live API answers 401: Terraform in `infra/` (#14) is merged but has never been applied. A first `infra:plan` failed because no API token was saved.

## Steps

1. **Setup wizard**: run `scripts/cloudflare-setup.sh` in a terminal (added in #16; merge it first). It covers the Zero Trust team, the API token (saved to Keychain) and an old dashboard `prices` app.
   <details><summary>Manual steps instead</summary>

   - Confirm a Zero Trust team exists at https://one.dash.cloudflare.com (Free plan).
   - Create a custom token at https://dash.cloudflare.com/profile/api-tokens with account permissions: Access: Apps and Policies → Edit; Access: Organizations, Identity Providers, and Groups → Read; D1 → Edit; Workers Scripts → Read.
   - Save it: `security add-generic-password -U -s cloudflare-prices-terraform -a "$USER" -w`

   </details>
2. **Plan**, then check it imports the D1 database and creates one policy and one Access app:
   ```sh
   export CLOUDFLARE_API_TOKEN=$(security find-generic-password -s cloudflare-prices-terraform -w)
   bun run infra:plan
   ```
3. **Apply and deploy**: `bun run infra:apply`, then `bun run deploy`. Commit the updated `wrangler.jsonc`.

`infra/terraform.tfvars` is already filled in locally (git ignores it).

## Watch for

- The Access app targets the Worker by `data.cloudflare_worker.prices.id`. If the plan shows `prices` there and apply fails, Cloudflare wants the Worker's ID, not its name.
- A `prices` Access app made earlier in the dashboard clashes with Terraform's. Delete it first.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 `bun run infra:plan` succeeds against Cloudflare
- [ ] #2 `bun run infra:apply` succeeds and fills `ACCESS_AUD` and `ACCESS_TEAM_DOMAIN` in `wrangler.jsonc`
- [ ] #3 https://prices.fullchee.workers.dev asks for a one-time PIN, then shows "Connected. 5 stores ready."
<!-- AC:END -->
