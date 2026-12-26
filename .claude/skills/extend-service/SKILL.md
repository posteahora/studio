---
name: extend-service
description: For contributors changing this repository. Where a new endpoint, service, table, MCP tool, job kind, check rule or web page goes and what to do next. Use for "add an endpoint", "new table", "new tool", "new page".
---

# Extend the service

## Where things go

| You are adding | Put it in | Then |
|---|---|---|
| An endpoint | `api-schema/src/modules/<module>.ts` with `defineRoute` | register in `api/src/routes/<module>.routes.ts` with `route(app, spec, handler)` |
| Business logic | `api/src/services/<name>.service.ts` | wire it in `api/src/deps.ts` |
| A table or column | a new file in `supabase/migrations/` (never edit an applied one) | add it to `db/src/schema.ts` |
| An MCP tool | `mcp-server/src/tools/<area>.tools.ts` with `defineTool` | add it to that file's exported list |
| A job on the brand workspace (no video project) | as `carousel`: `brand.service.ts` starts it with `project_id` null, `worker-render/src/carousel.ts` runs the carousel script on files from storage | an MCP tool in `brand.tools.ts` |
| A pipeline command | a job kind: the `jobs_kind_check` migration, `JobKind` in `db` and `api-schema`, preconditions in `job.service.ts`, the command in `worker-render/src/commands.ts` | a label in `web/.../renders.tsx` |
| A check rule | port it into `engine/src/check.ts` from `pipeline/check.mjs`, keeping the wording | a fixture-based test |
| A page | `web/src/app/(app)/<route>/` | queries in `web/src/lib/queries/<domain>.ts` |
| Code used by two or more packages | `shared` (auth, env), `db`, `storage`, `queue`, `library` or `engine` | not before the second use |

"Adding an endpoint" in `CONTRIBUTING.md` has the steps for one in order.

## Before you call it done

- A new table has row level security on with no policies, and every query on it is scoped to the owner.
- A route that takes an owner has a test that a second user gets 404. A human-only route (`auth: 'session'`) has a test
  that an API key and an OAuth client get 403.
- Anything a user can create has a count limit, anything they can send a size limit, each with a message that says it.
- A job kind: also follow the `change-worker` skill. A page: also follow `docs/DESIGN.md`.
- `npm test`, `npm run typecheck` and `npm run build` pass. After any change to jobs, auth, the worker or the MCP tools,
  `npm run smoke` passes too, with the app running.
