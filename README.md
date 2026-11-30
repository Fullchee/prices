# Prices

A personal "is this a good price?" checker for groceries. See [docs/intent/price-checker.md](docs/intent/price-checker.md).

Runs free on Cloudflare as a [TanStack Start](https://tanstack.com/start) app in SPA mode, backed by the D1 database `prices`. Every page is one prerendered shell, cached by a service worker so the app opens offline. Data comes from server functions, the only requests that reach the Worker. See [ADR 3](docs/adr/0003-tanstack-start-spa-mode.md).

## Develop

```sh
mise install && bun install
bun run dev    # applies migrations to a local D1, then serves http://localhost:5173
bun run test
bun run check
```

On `localhost` the server functions skip the Access check. The service worker exists only in a build (`bun run build`).

## Deploy

```sh
bunx wrangler login   # once
bun run deploy        # builds, applies new migrations to the remote D1, then deploys
```

Live at https://prices.fullchee.workers.dev.

## Infrastructure

| Piece                                       | Managed by                    |
| ------------------------------------------- | ----------------------------- |
| Worker code, bindings, `workers.dev` route  | `wrangler` (`wrangler.jsonc`) |
| D1 database, Access app and policy          | Terraform (`infra/`)          |
| Zero Trust team, API token, Terraform state | You, once (below)             |

Sign-in is Cloudflare Access with a one-time PIN sent to an allowed email. Server functions answer 401 until Access is set up.

### One-time setup

1. In the Cloudflare dashboard, open **Zero Trust** and create a team on the free plan.
2. Create an API token (**My Profile → API Tokens → Create Custom Token**) with these account permissions:
   - Access: Apps and Policies → Edit
   - Access: Organizations, Identity Providers, and Groups → Read
   - D1 → Edit
   - Workers Scripts → Read
3. If you turned on Access for `workers.dev` in the dashboard before, delete that `prices` app under **Zero Trust → Access → Applications**. Terraform creates its own.
4. Copy `infra/terraform.tfvars.example` to `infra/terraform.tfvars` and fill in your account ID and email.

### Apply changes

```sh
export CLOUDFLARE_API_TOKEN=…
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
