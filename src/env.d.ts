// Types `env` from `cloudflare:workers`; keep in step with the bindings and vars in wrangler.jsonc.
declare namespace Cloudflare {
  // eslint-disable-next-line typescript/consistent-type-definitions -- Cloudflare.Env is an interface, and only an interface can merge into it.
  interface Env {
    DB: D1Database;
    ACCESS_TEAM_DOMAIN: string;
    ACCESS_AUD: string;
    TSS_SHELL: string;
  }
}
