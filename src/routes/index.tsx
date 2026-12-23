import { env } from "cloudflare:workers";
import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { countStores } from "#src/server/stores.ts";

const getStoreCount = createServerFn({ method: "GET" }).handler(async () => countStores(env.DB));

export const Route = createFileRoute("/")({
  loader: async () => getStoreCount(),
  component: Home,
  pendingComponent: () => <p className="status">Checking the connection…</p>,
  // An expired Access session redirects the call to the login page cross-origin, which throws.
  errorComponent: () => (
    <p className="status bad">
      Not signed in. <a href="/sign-in">Sign in again</a>
    </p>
  ),
});

function Home() {
  const stores = Route.useLoaderData();

  return <p className="status ok">Connected. {stores} stores ready.</p>;
}
