# Architecture

How the service fits together and where everything is. Read this instead of the code base before starting. The rules are
in [AGENTS.md](../AGENTS.md); this file only describes.

## How a request flows

```
MCP client ──► mcp-server ──► api ──► Postgres (Kysely)         web ──► api
                                │ ──► Redis (BullMQ) ──► worker-render ──► pipeline/ (run from .pipeline/)
                                │ ──► object storage ◄──────────┘
web ──► preview (the pipeline's draft player, on its own origin)
```

- **`api-schema` is the contract.** Every endpoint is declared once there (TypeBox). The API registers it, the web
  app and the MCP server call it through the typed client, and the OpenAPI document is generated from it.
- **Only `api`, `worker-render` and `preview` touch the database**, through Kysely. Tables have row level security on
  with no policies. Every query is scoped to the owner by hand: a query without `owner_id` (or a join that implies
  it) is a bug.
- **Auth and database are separate Supabase projects** in configuration (`SUPABASE_AUTH_*`, `SUPABASE_DB_*`), even
  when both point at one stack. Never add a foreign key to `auth.users`; never read auth tables.
- **Object storage is a project's disk.** A job brings the project's files down into a scratch folder, runs the
  pipeline, and sends back what changed. Nothing durable lives on a worker.
- **The queue only carries a job id.** The `jobs` row is the record: status, step, log, error, result.

## What is in each folder

| Path | What is in it |
|---|---|
| `packages/api-schema/src/modules/` | One file per area: `projects`, `jobs`, `files`, `marks`, `library`, `music`, `brand`, `settings`, `secrets`, `api-keys`, `me`, `system`. `route.ts` is `defineRoute`; `client.ts` the typed client |
| `packages/api/src/server.ts`, `deps.ts` | The Fastify app (error shape, auth plugin, routes) and the one place services are built |
| `packages/api/src/plugins/auth.ts` | Session, OAuth client or API key → `request.user` with `via` |
| `packages/api/src/services/` | `project` (check, approval, revisions), `job` (preconditions per kind), `file` (uploads), `mark` (review notes), `library` + `theme-store` + `theme-file` (themes, fonts, pieces, shaders), `settings`, `secret`, `music` (the user's own music beds), `brand` (the Personal Brand OS workspace: weeks, posts, slides, styles), `api-key`, `user` |
| `packages/api/src/lib/` | `route.ts` (registers a spec), `errors.ts`, `public-url.ts` (what a worker may open) |
| `packages/mcp-server/src/` | `server.ts` (HTTP, OAuth metadata), `mcp.ts` (tools, prompts, the instructions every client gets), `tools/` |
| `packages/worker-render/src/` | `run-job.ts` (a job's life), `workspace.ts` (storage ↔ scratch folder, custom themes), `commands.ts` (kind → pipeline script), `run-command.ts` (the child process), `carousel.ts` (a carousel's slides, from the brand workspace) |
| `packages/preview/src/server.ts`, `static/` | The draft player on its own origin: public static files, per-project cookie; `static/caption.html` draws one caption style live for the library's cards; `static/storyboard-player.html` is the storyboard page's live picture with the full sound mix, driven by the web app with messages; `static/palette.html` shows a theme's blocks over the project's clip in the colours being tried |
| `library/` | The library everyone gets: `themes/<name>/` (base themes: `theme.json`, `kit.js`, `RULES.md`, pieces by category, effects, transitions, fonts, captions), `ui/` (kits), `_shared/` (pieces, effects, caption styles, sounds, engines every theme uses), `models/`, `quality.json` (how far each item has got: draft, passed or hidden) |
| `pipeline/` | The scripts that make a video (`make.mjs`, `check.mjs`, `stills.mjs`, `patch.mjs`, `check-theme.mjs`, `theme-test.mjs` …) and its draft player (`draft/`). `dashboard/` is the small local server those scripts start to draw pages; it is not a screen of this product |
| `templates/`, `settings/`, `style/` | Video templates; the settings defaults; an example style profile |
| `packages/engine/` | `vendor/` (the pipeline's timeline and sections code, copied), `src/check.ts` (the ported checker), `src/settings.ts` |
| `packages/library/` | `scripts/build-catalog.mjs`, `src/custom-theme.ts` (validate and resolve a user's theme) |
| `packages/db/` | `schema.ts` (Kysely types), `client.ts`, `testing.ts` (in-process Postgres with the migrations) |
| `packages/worker-render/seccomp/`, `chrome-wrapper.sh`, `src/egress-proxy.ts` | The worker's hardening: the seccomp profile that lets Chrome keep its sandbox, and the proxy that keeps pages off private networks |
| `packages/local/` | `npm start`: the whole service in one process on the user's own computer. The same API, MCP server, preview and worker, with the database (PGlite in `.data/`), file storage (a folder) and queue (in memory) swapped in, and no accounts |
| `packages/local/src/one-address.ts` | The one address the browser uses on the user's own computer (`:3000`): the API under `/_api`, the preview's folders, the web app for the rest. It is what lets the studio open inside the Claude app |
| `packages/local/src/publish.ts` | Publishing to the user's networks through their PosteAhora account, from their own computer: the connection (`posteahora.ts`), the window that asks for the final yes (`computer.ts`) and the routes the web app's `/publish/<name>` calls (`publish-routes.ts`) |
| `scripts/` | `setup.mjs` (one-time setup; `--stack` for the hosted stack), `dev.mjs` (start everything against Supabase and Redis), `smoke.mjs` (end-to-end check, of whichever is running), `pipeline-sync.mjs` (this repository → `.pipeline/`), `theme.mjs` (`theme:new`, `theme:export`, `theme:check`, `theme:test`), `effect-bench.mjs` (`effect:bench`: one library item on several clips, before and after) |
| `packages/storage/`, `queue/`, `shared/` | The object-storage port, BullMQ helpers, token verification and env reading |
| `packages/web/src/app/` | `(app)/` signed-in pages (`projects`, `library`, `studio`, `connections`, `settings`), `login`, `oauth/consent`, `globals.css` |
| `supabase/migrations/` | The schema, in order. One change per file, with a comment saying why |
