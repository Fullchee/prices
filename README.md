# Prices

A personal "is this a good price?" checker for groceries. See [docs/intent/price-checker.md](docs/intent/price-checker.md).

Runs free on Cloudflare: a Worker serves the app from `public/` and the API from `src/worker/`, backed by the D1 database `prices`.

## Develop

```sh
mise install && bun install
bun run dev    # applies migrations to a local D1, then serves http://localhost:8787
bun run test
bun run check
```

On `localhost` the API skips the Access check.

## Deploy

```sh
bunx wrangler login   # once
bun run deploy        # applies new migrations to the remote D1, then deploys
```

Live at https://prices.fullchee.workers.dev.

## Infrastructure

| Piece                                       | Managed by                    |
| ------------------------------------------- | ----------------------------- |
| Worker code, bindings, `workers.dev` route  | `wrangler` (`wrangler.jsonc`) |
| D1 database, Access app and policy          | Terraform (`infra/`)          |
| Zero Trust team, API token, Terraform state | You, once (below)             |

Sign-in is Cloudflare Access with a one-time PIN sent to an allowed email. The API answers 401 until Access is set up.

### One-time setup

Run `scripts/cloudflare-setup.sh` in a terminal. It walks you through four stages:

1. Writes `infra/terraform.tfvars` with your account ID and email.
2. Opens the dashboard to create a Zero Trust team on the Free plan.
3. Has you create an API token and saves it to Keychain.
4. Checks the token and team, and offers to delete a `prices` Access app made earlier in the dashboard.

### Apply changes

```sh
export CLOUDFLARE_API_TOKEN=$(security find-generic-password -s cloudflare-prices-terraform -w)
bun run infra:plan
bun run infra:apply   # applies, then writes the Access vars into wrangler.jsonc
bun run deploy
```

Commit the updated `wrangler.jsonc`, then open https://prices.fullchee.workers.dev. It should say "Connected. 5 stores ready."

Terraform state lives in `infra/terraform.tfstate`, which git ignores. If you lose it, `bun run infra:apply` re-imports the database; delete the old Access app and policy in the dashboard first.

The Worker checks the Access token itself as well, so a misconfigured Access app still gets 401.

## Database

- Schema: `db/migrations/`. Add a new numbered file for each change; never edit an applied one.
- Run SQL: `bunx wrangler d1 execute prices --remote --command "SELECT * FROM stores"`.
