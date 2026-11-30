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

## Login (Cloudflare Access)

The API answers 401 until these steps are done. Do them once.

1. In the Cloudflare dashboard, open **Workers & Pages → prices → Settings → Domains & Routes**.
2. Next to `workers.dev`, turn on **Cloudflare Access**. Set up a Zero Trust team if asked (free for up to 50 users).
3. Open **Manage Cloudflare Access**. Copy the **Application Audience (AUD) tag** and the team domain (`<team>.cloudflareaccess.com`).
4. Check the policy allows only your email.
5. Put both values in `wrangler.jsonc` under `vars` (`ACCESS_AUD`, `ACCESS_TEAM_DOMAIN`), then run `bun run deploy`.
6. Open https://prices.fullchee.workers.dev, sign in, and check it says "Connected. 5 stores ready."

The Worker checks the Access token itself as well, so preview URLs and a misconfigured Access app still get 401.

## Database

- Schema: `db/migrations/`. Add a new numbered file for each change; never edit an applied one.
- Run SQL: `bunx wrangler d1 execute prices --remote --command "SELECT * FROM stores"`.
