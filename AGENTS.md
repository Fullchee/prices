# prices

Playbooks: `~/personal-projects/home/docs/playbooks/pwa.md` and `~/personal-projects/home/docs/playbooks/cloudflare-worker.md`. Add lessons that apply to every project of these types there, not here.

## Commands

- **Setup**: `mise install && bun install` (lefthook installs the git hooks).
- **Check**: `bun run check` runs Vite+ format, lint and type checks; `bun run check --fix` fixes what it can.
- **Build**: `bun run build` builds the app, prerenders the shell and writes the service worker.
- **Test**: `bun run test` (Vitest via Vite+). Import test helpers from `vite-plus/test`.
- **Dead code and duplication**: `bun run fallow`.
- **Scripts and workflows**: `bun run lint:sh`, `bun run lint:actions`, `bun run lint:tf`.
- **Infra**: `bun run infra:plan`, then `bun run infra:apply`. Needs `CLOUDFLARE_API_TOKEN` and `infra/terraform.tfvars`. Before you change infrastructure or the database schema, read `docs/infrastructure.md`.

## Agent skills

### Issue tracker

Issues live in GitHub Issues for `Fullchee/prices`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default labels, each named after its role (`needs-triage`, `ready-for-agent`, ...). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Lessons log

Each line is one rule, added after a mistake: the right action first, then why. Insert it at a random spot in the list.
