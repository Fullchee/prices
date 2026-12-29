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

## Tasks

Open work lives in `backlog/tasks/`. Run `bun run backlog browser` to see the board. Commands: [docs/agents/issue-tracker.md](docs/agents/issue-tracker.md).

## Deploy

```sh
bunx wrangler login   # once
bun run deploy        # builds, applies new migrations to the remote D1, then deploys
```

Live at https://prices.fullchee.workers.dev.

## More docs

- [Infrastructure](docs/infrastructure.md): one-time Cloudflare setup, Terraform changes, and how to change or query the database.
- [Intent](docs/intent/price-checker.md): what the app is for.
- [docs/adr/](docs/adr/): why the big decisions went the way they did.
