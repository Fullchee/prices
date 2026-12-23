# 3. TanStack Start in SPA mode

Date: 2026-11-30

## Context

- The app is a PWA for one user, behind Cloudflare Access. It must open in a store with weak signal.
- Server rendering helps search engines and first paint. Neither matters behind Access, and pages rendered per request can't open offline.
- A plain Vite SPA with TanStack Router would cover routing and loaders. Start was chosen anyway, to learn it while the Worker was 70 lines.

## Decision

- **TanStack Start with SPA mode on.** The build prerenders one shell, `index.html`, and Cloudflare serves it for every page (`not_found_handling: single-page-application`).
- **Server functions replace the `/api/*` routes.** Only `/_serverFn/*` runs the Worker.
- **One global function middleware checks the Access token** (`src/start.ts`), so no server function can skip it.
- **`scripts/build-sw.ts` writes the service worker after `vp build`.** vite-plugin-pwa runs before Start writes the shell, so it can't precache it.
- **`TSS_SHELL: "true"` is a Worker var.** Start's prerender sets its shell flag in Node, which the Cloudflare preview Worker can't see.

## Consequences

- Loaders run in the browser and call server functions. Offline, they fail; queueing scans offline is future work.
- Moving to server rendering later means dropping SPA mode and `TSS_SHELL`, not rewriting routes.
- Tests reach D1 through `getPlatformProxy`, because the Cloudflare Vite plugin can't start inside Vitest. `vite.config.ts` drops the app plugins under Vitest.
- Reloading a cached page never reaches Cloudflare Access. An expired session signs in again through `/sign-in`, and the service worker leaves `/sign-in` and `/cdn-cgi/*` to the network.
