# Security

How PosteAhora Studio keeps one user's work away from everyone else, and keeps the code users' agents
write away from the machine that runs it. Read this before you touch sign-in, API keys, OAuth, stored
user secrets, file uploads, database access, the MCP server, the preview, the render worker, or any code
a user's agent can write (pieces, shaders, caption styles, Python effects, storyboards). It describes the
model, not every line; the code is the source of truth, and `docs/DEPLOYING.md` covers the operator's part.

This is a public repository. Keep it that way: never commit a user's footage, voice, face or notes, and
never write the details of an unfixed weakness here. Every check that was done is listed in
[SECURITY-LOG.md](SECURITY-LOG.md). Report a weakness only with proof — file, line, how
it is abused, what the attacker gets — and keep that report out of the repository.

## What we protect

- **One user's work from another.** Projects, uploads, themes, notes, styles, music, secrets and jobs
  belong to one account. Nobody reaches another account's data or acts in their name.
- **The person's sign-off.** The final video is made only from a storyboard the person approved in the
  web app. No agent, API key or OAuth client can approve on their behalf.
- **The machine that renders.** A piece, shader, caption style or Python effect a user's agent writes is
  code. It must not read the render machine's secrets, reach its network or another project's files, or
  escape onto the host.
- **Stored secrets.** A user's own API key (their ElevenLabs key) is sealed at rest; the service and the
  worker hold database and storage credentials that must never reach a user, a log or the browser.
- **The one-computer install.** When the whole thing runs on a person's own computer there is no sign-in,
  so nothing on the wider web may reach it through their browser or act as them.

## Who could attack, and from where

- **A signed-in user** of a hosted install, trying to read or change another user's data, make the service
  act beyond their plan, or get their own code run where it can do harm.
- **A user's own agent**, which follows instructions. Those instructions can come from content the agent
  reads — a storyboard, a note, a transcript, a captured web page, an imported file — so the agent can be
  steered by text its user did not write.
- **A web page the person visits**, trying to reach a one-computer install that is listening on their own
  machine, or to read a hosted user's session.
- **A storyboard or piece** that names an address or a file, trying to make the renderer fetch a private
  address (a cloud metadata service, an internal host) or read a file outside the project.

## Protections, and where they live

**Sign-in and identity.** `packages/shared/src/token-verifier.ts` checks every access token (issuer,
audience, signature); anonymous tokens are refused. `packages/api/src/plugins/auth.ts` turns a token or an
API key into a user and marks how they arrived (a person's session, an OAuth client, or an API key).
`packages/api/src/lib/route.ts` applies each route's `auth` before its handler runs.

**Actions only a person may take are `auth: 'session'`** — approving, finishing and reopening a project,
and every API-key and stored-secret route. An API key or an OAuth client calling one gets 403. There is no
approve tool on the MCP server, and there must never be one: approval is the human's, given in the web app.
Telling a waiting agent what was pressed on the page (`projects.press`) is one of them too: an agent can wait for the
person (`contentskills_wait_for_user`), and cannot press for them. Being told of a press approves nothing by itself.

**Every query is scoped to the owner.** The database client connects as a privileged role and bypasses
row-level security (`packages/db/src/client.ts`), so each service scopes every read and write by `owner_id`
or `user_id` by hand. A route that takes an owner has a test that a second user gets 404
(`packages/api/test`). New tables ship with RLS on and no policies, so nothing reaches them through
Supabase's public API — only the API, preview and worker do, over their own connection.

**API keys** are random, shown once, and stored only as a hash (`packages/api/src/services/api-key.service.ts`).
The `authorization` header is redacted in every log.

**Limits on everything a user can create or send** (`packages/api/src/services/*`, the schema patterns in
`packages/api-schema/src/modules/*`): a cap on projects, files, notes, themes, theme files, styles, music
and waiting jobs, a 2 MB body, and a request-per-minute limit that counts per person, or per address for a
caller who is nobody yet (`packages/api/src/server.ts`, `packages/api/src/plugins/auth.ts`).

**Uploads** go only to a small set of path shapes and media content types, validated by schema pattern, and
are served by short-lived signed links (`packages/api-schema/src/modules/files.ts`,
`packages/api/src/services/file.service.ts`). An id a storyboard carries that becomes a file name — a shot,
theme, project, sound, style or music name — is matched against a strict pattern (`^[a-z0-9-]+$` or close to
it), and arguments reach pipeline scripts as a validated argument list, never a shell string. A storyboard
is authored JSON, typed loosely in the contract and judged by the checker rather than the schema
(`packages/engine/src/check.ts`, `pipeline/timeline.js`, `pipeline/check.mjs`): files it names must be inside
its own project, and numbers that reach FFmpeg must be numbers. Give each new field the same treatment.

**Code users' agents write is gated and contained.**
- `ALLOW_CUSTOM_CODE` turns pieces and shaders on or off; `ALLOW_THEME_PYTHON` turns Python effects,
  transitions and caption styles on or off. Both are checked before such a file is accepted
  (`packages/api/src/services/theme-file.service.ts`) and again by the worker.
- JavaScript pieces and GLSL shaders are drawn in a headless Chrome, not in a service that holds a session,
  on an origin of their own (the preview, below).
- The worker spawns each pipeline step with an argument list, never a shell string, and with only a
  whitelist of environment variables — never the database or storage credentials
  (`packages/worker-render/src/run-command.ts`). A stuck step is killed with its whole process group.
- With `ALLOW_THEME_PYTHON=true` the worker checks at start that such code could not read its settings, and
  stops if it could (`packages/worker-render/src/own-secrets.ts`); its image is built so that it cannot.

**The render machine's network is filtered.** Chrome is pointed at a filtering proxy that resolves each
host itself and connects only to public addresses on ports 80 and 443
(`packages/worker-render/src/egress-proxy.ts`, `chrome-wrapper.sh`); the pipeline's own page guard does the
same for pages it drives (`pipeline/net-guard.mjs`), and a reference reel is downloaded through the
worker's proxy (`pipeline/style.mjs`). A storyboard URL submitted to the API is checked
against `isPublicUrl` / `isPrivateAddress` (`packages/shared/src/public-url.ts`) before a job runs. The
operator must also deny the worker any route to private addresses: the proxy covers only what is sent to it.

**Stored secrets** are sealed with AES-256-GCM (`packages/shared/src/secret-box.ts`); the key is opened only
to run the owner's own paid-voice job. Pino redaction and the worker's env whitelist keep keys out of logs
and out of pipeline subprocesses.

**The preview runs on its own origin** (`packages/preview/src/server.ts`). It serves a project's storyboard
and media only to a browser holding a short-lived, per-project cookie set from a link the API signs. Its
pages carry a strict content-security policy (scripts from its own origin and a page's own inline scripts by
hash, nothing a storyboard or link adds), `frame-ancestors` limited to the web app, `nosniff` and
`no-referrer`. It is a separate origin on purpose: it runs theme and piece code, which must never share an
origin with anything holding a session. The token is kept out of its logs.

On a person's own computer (`npm start`) the preview shares the web app's address instead, because the Claude
app's browser reaches one address only (`packages/local/src/one-address.ts`). Isolation then rests on four
things, all needed (`packages/preview/src/passes.ts`):

- Every answer carries `sandbox allow-scripts` and the frames say the same, so a page has no origin: no reach
  into the app, no storage, no cookies. Never add `allow-same-origin` to either.
- Its policy names the preview's own folders, never `'self'` or the bare address: the web app's scripts are at
  the same address and carry this install's token.
- What is private is named by a pass, 160 random bits that last an hour and stand in the address where the
  project's or the theme's name would. Cookies are not read. Anything new that is private needs a pass too.
  A pass stands only in texts that name no other site, and a storyboard that brings markup gets a page that
  reaches this address only (`reachOf`).
- `/_next` is refused to any request the browser marks as coming from another site, a sandboxed page included.
  Stored files are answered with a sandbox of their own, so an uploaded file never runs as the app.

**The one-computer install** listens on `127.0.0.1`, answers only requests that name this computer
(`packages/shared/src/local-host.ts`, the `localOnly` host check on the API and preview), and the MCP server
additionally checks the request's `Origin`. The web app refuses to serve its scripts to any host name but
this computer's (`packages/web/next.config.ts`), so a page elsewhere that points a name at `127.0.0.1`
cannot be served them. The local token file is written owner-only.

An agent whose shell is kept off the network (Codex) is not given a way onto it, because any address of this
computer would let it act as the person. It names a file to `contentskills_add_file` instead, together with the
SHA-256 of its contents. The studio may read more of the disk than the agent's sandbox, so it takes only a file on
this computer's disk whose SHA-256 the agent can give, which it gets by reading the file itself
(`packages/mcp-server/src/tools/local.tools.ts`; a hosted service never lists the tool). For the same reason the
file storage does not follow symbolic links or junctions inside its folder (`packages/storage/src/file.ts`).

**Finished files are sent to PosteAhora only.** `contentskills_send_to_posteahora` sends to `api.posteahora.com` or to
PosteAhora's own storage host, compared whole (`packages/mcp-server/src/tools/media.tools.ts`): anyone can rent space
at the same storage provider. The studio does not know whose PosteAhora account an upload address belongs to:
PosteAhora issues it, and it works for a few minutes.

"Do it with Claude Code" (`packages/local/src/agent-run.ts`) runs with the person's token, no shell or file tools, a strict MCP
config and a tool allowlist, under a time cap.

**Publishing from the one-computer install** (`packages/local/src/publish.ts`, `posteahora.ts`) puts a video on the
person's real social accounts, so an agent must never be able to do it alone:

- The final yes is asked in a window of the computer itself (`computer.ts`), outside any browser an agent can click
  in. It names the accounts, the moment and the text; no answer means no, and a computer that cannot show it cannot
  publish. Never add a way around it, and no tool of the MCP server publishes.
- What is published is what was asked. The window says what will happen first, then shows every word that goes out,
  on one line and without invisible characters; a long text takes several windows. A video made anew since the person
  watched it, or while the window is open, is refused. Text reaches the window as an argument or a variable, never inside a script.
- The routes take the person's token only; an agent's is refused.
- The sign-in is PosteAhora's own page, opened in the person's browser: OAuth with PKCE and a one-time `state`. The
  access is sealed in `.data/posteahora.json` (owner-only) with the install's key, and is never sent to a page,
  logged or given to an agent. Whatever PosteAhora's answers name, requests and pages go to its own https addresses only.

## Accepted risks and assumptions

- **On a person's own computer, their agent can run code on their machine by design.** It can save a Python
  effect to a theme and render a job, and a storyboard it reads can carry instructions. This is the same
  trust a person already gives an agent they run locally. It is not available to the limited "Do it with
  Claude Code" run.
- **Running code users' agents wrote is only as safe as where it runs.** On a hosted service, pieces and
  shaders need `ALLOW_CUSTOM_CODE`, and Python effects need `ALLOW_THEME_PYTHON` *and* a container per job
  with no route to private addresses and no shared secrets a subprocess can read. Turn Python on only when
  that holds.
- **The filtering proxy covers what is sent to it**: the browser and the reel download, not code that has
  escaped them. The operator's network policy is the real boundary; deny private egress.
- **The preview shares one origin across projects.** Isolation between projects rests on the per-project
  cookie and the policy above, not on a separate origin per project.
- **A host name can resolve differently the second time it is asked.** The address checks are a first line;
  the network policy is the second.

## When you change code in these areas

- New table: RLS on, no policies; scope every query by owner; add the second-user-gets-404 test.
- New endpoint: check the owner on the server; a human-only action is `auth: 'session'` and gets a test
  that an API key and an OAuth client get 403.
- New place that fetches a URL a user supplied: check it against `isPublicUrl`, and send a subprocess through
  the worker's proxy.
- Never print, log or commit a secret or user data. Never send a pipeline or database error straight to a
  client.
- For a change here, run a security review with a fresh agent that did not write the code (see the
  `security-audit` skill). Say in the pull request only that the review was done and its findings fixed;
  the details of anything still open go to the maintainer privately, never into the repository.
