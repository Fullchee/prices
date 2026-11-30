// PROTOTYPE: proxies UPCitemdb's free trial API (100 lookups/day), which only allows calls from its own site.
export async function onRequestGet({ request }) {
  const code = new URL(request.url).searchParams.get("code");
  const res = await fetch(`https://api.upcitemdb.com/prod/trial/lookup?upc=${encodeURIComponent(code)}`);
  return new Response(res.body, { status: res.status, headers: { "content-type": "application/json" } });
}
