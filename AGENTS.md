# PosteAhora Studio: instructions for coding agents

The only source of rules for every coding agent; `CLAUDE.md` and `GEMINI.md` just import it. Keep it under 200 lines:
a procedure goes in a skill, a design rule in `docs/DESIGN.md`. It has two parts:

- **Part 1, "Set me up"**: the user cloned this repository and wants it running. They may be a beginner. Do it for them.
- **Part 2, "Contributing"**: you are changing this repository's code.

If the user says "set me up", "setup", "get this running" or "open my studio", you are in Part 1. Do not read Part 2 for that.

---

# Part 1: "Set me up" (the user wants to run it)

The user may not know what a terminal or npm is. Never ask them to type a command; run it for them and say in one plain
sentence what is happening. Never show them an error unread: say what it means and what you are doing about it.

It runs on their own computer, in one window: no Docker, no account, nothing to sign in to. It needs three tools and nothing else.

1. **Find the folder.** If the current folder is this repository (it has this file and `packages/local`), use it.
   Otherwise clone it where the user keeps their projects and work there.
2. **Check the three tools**: `node --version` (22 or newer), `ffmpeg -version`, `uv --version`. Install what is missing
   with the system's package manager, after asking: macOS `brew install node ffmpeg uv`; Windows
   `winget install OpenJS.NodeJS.LTS Gyan.FFmpeg astral-sh.uv`; Linux `apt install ffmpeg`, Node from nodejs.org,
   uv from `curl -LsSf https://astral.sh/uv/install.sh | sh`. `npm run setup` checks them again and prints the exact
   line for anything still missing.
   - On an Intel Mac (`uname -m` prints `x86_64`), do not install Homebrew: it no longer builds packages for Intel. Use
     Node's macOS installer (or its official tarball), uv from the same `curl` line as Linux, and the static Intel
     builds of `ffmpeg` and `ffprobe` from evermeet.cx (the macOS builds ffmpeg.org links to; they are two separate
     downloads, and the pipeline needs both) in a folder on PATH, such as `~/.local/bin`. Before using them, check each
     download against the `.sig` signature evermeet.cx publishes beside it: the signing key's fingerprint is
     `20F6 EA3E 0CFD 6B4C 5344 7A73 476C 4B61 1A66 0874`.
3. **Run `npm run setup`.** It is safe to run again and skips what is done. The first run downloads about 3.7 GB (the
   voice, the transcriber and the browser the videos are drawn with) and takes a while: tell the user it will, and that
   nothing is needed from them meanwhile. **Lite** (they say "lite", "small", or are short on disk space):
   `npm run setup -- --lite`, about 1 GB; it makes videos from a topic or script in the built-in voice and leaves out
   editing their own footage and narrating from their own recording (a plain `npm run setup` adds those later). Say that
   in one line.
4. **Run `npm start` in the background** and wait for the line "PosteAhora Studio is running" (or until
   `http://localhost:3301/health` answers). It keeps running in that window: do not stop it when you are done.
5. **Connect yourself.** The agent server is at `http://localhost:3302/mcp` and needs no key and no sign-in on this
   computer. This folder already carries the connection for Claude Code (`.mcp.json`), Cursor (`.cursor/mcp.json`),
   Gemini CLI (`.gemini/settings.json`), Codex (`.codex/config.toml`) and VS Code Copilot (`.vscode/mcp.json`): if your tools named `contentskills_…` are there, you are connected. If not:
   Claude Code `claude mcp add --transport http posteahora-studio http://localhost:3302/mcp`; Codex
   `codex mcp add posteahora-studio --url http://localhost:3302/mcp`; any other agent, add an MCP
   server (Streamable HTTP) at that address in its own settings, then reload. Check with `contentskills_whoami`.
6. Call `contentskills_get_settings`. If `settings.me.name` is empty or still "Your Name", or
   `settings.me.handle` is empty or still "yourhandle", ask what to save for each missing value. They can also give
   a role or skip this step. If they give values, change those fields in `settings.me`, then pass `me`, `audio`,
   `captions` and `voice` from `settings` as `own` to `contentskills_update_settings`, so their other preferences are
   kept. Leave `style` out: it is not a setting, and the save is refused with it.
7. **In the Claude app, open it beside the chat**: if you have the Browser pane's tools, open `http://localhost:3000` there
   (`.claude/launch.json`: "studio-already-running", or "studio" to start it too). They then choose in the pane and write
   to you in the chat, without changing windows. Never press "Make the video" or "Approve" there for them.
8. **Tell the user**: "It is ready. Open http://localhost:3000 to see your videos. Ask me for a video whenever you
   like: 'make a 30-second video about …', or give me a clip of you talking."

**"Open my studio" / "open my dashboard"**: if `http://localhost:3000` does not answer, run `npm start` in the
background again, then open it beside the chat (step 7) or give them the address. Their videos, uploads and settings are kept in `.data/` between runs.

If setup stops, it says what is missing in plain words: fix that and run it again. If a port is taken, `npm start` says
which. Never delete `.data/` or `.pipeline/` to "start clean" without asking: the user's videos live in `.data/`.

**Once it runs, making videos is the MCP server's job, not this file's.** Its tools carry their own instructions and the
playbooks (`contentskills_list_skills`): for a clip of someone talking read `edit-talking-head`, one step at a time; for a
video from a topic or script read `make-video` and `video-rules`. The same
playbooks are in `skills/` in this folder, and the storyboard reference in `docs/REFERENCE.md`.

Running it as a hosted service for many people (accounts, Supabase, Redis, workers in containers) is Part 2,
`CONTRIBUTING.md` and `docs/DEPLOYING.md`: `npm run setup -- --stack`, then `npm run dev`.

---

# Part 2: Contributing (you are changing this repository)

## Read before you start

| Work | Read |
|---|---|
| Running, testing, adding a base theme | `CONTRIBUTING.md` |
| Finding your way in the code: how a request flows, what is in each package | `docs/ARCHITECTURE.md` |
| What the product is, who it is for, what it does not do | `docs/PRODUCT.md` |
| Any screen of the web app: component, page, text, animation | `docs/DESIGN.md` |
| Sign-in, API keys, OAuth, stored secrets, uploads, database access, the MCP server, the preview, the worker, or code users' agents write | `docs/SECURITY.md` |
| How a video must look and move | `docs/VIDEO-RULES.md`, `docs/REFERENCE.md` |
| Hosting it for other people | `docs/DEPLOYING.md` |

Procedures for contributors are skills in `.claude/skills/<name>/SKILL.md`; open the file if your tool does not load them.
(`skills/` is something else: the playbooks the product gives to its users' agents.)

| Skill | Use it for |
|---|---|
| `extend-service` | an endpoint, service, table, MCP tool, job kind, check rule or page: where each goes |
| `change-worker` | anything in `packages/worker-render`, job kinds, how the pipeline is run |
| `change-library` | anything in `library/`, `pipeline/`, `templates/` or `skills/` |
| `security-audit` | a security review of a change or the whole codebase, with proof |

**What this is.** PosteAhora Studio, whole: the library (`library/`: themes, pieces, effects, transitions, sounds), the
pipeline that turns a storyboard into a video (`pipeline/`), the templates, and the service
around them. An MCP client talks to a server, the user reviews and approves in a web app, and a worker renders. It
runs on one person's computer (`npm start`) or as a hosted service for many (`npm run dev`, containers). Nothing
depends on the user's filesystem; the only files that leave their machine are media they upload.

This repository succeeds the earlier `contentskills` repository, where an agent made a video by running the pipeline's
commands on the user's machine. Everything that could be done there must be possible here.

**The rule above all others: the library and the pipeline are the product; the service is how people reach them.**
Themes, pieces, effects, the storyboard format, the check rules, review notes, templates and skills have one home:
`library/`, `pipeline/`, `templates/`, `skills/`, `docs/`. The service runs them unchanged and never keeps a second
version of what they decide. A change to how a video looks or is checked is made there, and the service follows.

**Two kinds of theme, and the same for everything a theme holds** (pieces, effects, transitions, caption styles, kits):

- **Base themes** are folders in `library/themes/<name>/`, shipped to everyone. They are added and changed by pull
  request: `npm run theme:new`, `theme:check`, `theme:test` (see `CONTRIBUTING.md`, "Adding a base theme").
- **Private themes** belong to one user and never touch this repository: a row in `themes` (a base theme to start
  from, and their own colours, fonts and frame) plus their own files in `theme_files` and object storage (fonts,
  pieces, shaders, Lottie, art, a kit, caption styles, Python effects and transitions). The worker writes one out as
  a whole theme folder for the length of a job (`writeThemeFolder`). `npm run theme:export` turns one into a base
  theme folder, ready for a pull request.

## Three things never to do

1. **Never edit copied or generated files.** `packages/engine/vendor/*` is copied from `pipeline/` and `settings/` by
   `npm run engine:sync`; `packages/library/src/catalog.gen.json` is built from `library/` by `npm run library:build`;
   `.pipeline/` is the run folder, filled from this repository by `npm run pipeline:sync`. Change the source, then
   re-run the command.
2. **Never let anything but the user approve a storyboard.** Approval is the user's sign-off, given in the web app.
   Routes that need the person are declared `auth: 'session'`; an API key or an OAuth client is refused. Do not add
   an approve tool to the MCP server, and do not move a human-only route to `auth: 'user'`.
3. **Never put user-written text into code.** Storyboards, piece source, shaders, specs and notes are data. They are
   written to files of their own and read by fixed loaders. Arguments reach pipeline scripts through `spawn` with an
   argument list, never a shell string, and every one is validated by a schema pattern first.

## Rules for the code

**Routes are thin.** Validate (the spec does it), call a service, map its result to HTTP. No queries in a route.

**Services are makers that return a port.** `makeThingService(deps): ThingService`. The interface is the only public
surface; dependencies come in as arguments, so tests pass real ones built on test infrastructure. Do not hang
services on the Fastify instance.

**Services return result unions, routes branch on `t`.** `{ t: 'ok', … } | { t: 'not_found' } | { t: 'invalid',
message }`. A route's `switch` has no default, so a new case is a compile error until it is handled.

**Errors the caller sees are `ClientError`s** with a stable `code` and a message written for a person: what
happened and what to do. Anything else thrown becomes a generic 500 and is only logged. Never send a database or
pipeline error to a client unread.

**Messages are part of the product.** An agent acts on the text a tool returns. Say what is wrong, where, and the
fix, in the pipeline's own voice (`"scenes/x" does not exist in minimal`, not `validation failed`). Every tool
result that leaves the agent with a next step says it in `next`.

**Schemas.** TypeBox everywhere, including MCP tool inputs (TypeBox is JSON Schema, so nothing is declared twice).
Storyboards and plans are authored JSON: typed loosely in the contract and judged by the checker, not by the schema.
Every string that ends up as a path or a command argument has a `pattern`, and no pattern admits a leading `-`,
`..` or `/`.

**TypeScript.** Strict, `noUncheckedIndexedAccess`. `type` imports for types. `??` rather than `||` for defaults.
No `any` outside code that reads authored JSON, where it is marked. Files are `kebab-case`: `*.service.ts`,
`*.routes.ts`, `*.tools.ts`, `*.spec.ts`. Generated files end in `.gen.*`.

**Logging.** Pino, through `request.log` or the worker's logger; never `console.log`. Never log a token, a key or a
signed link.

**Limits.** Anything a user can create has a count limit and anything they can send has a size limit, each with a
message that says what the limit is.

## Rules for tests

- **A test must be able to fail for a real defect.** No test of a mock, no test that restates the code.
- **Use the real thing one layer down.** API tests run the real migrations on an in-process Postgres
  (`@contentskills/db/testing`) and call the server over HTTP with the real typed client. MCP tests drive a real
  MCP client through the real API. Only the edges are stood in for: object storage, the queue, the pipeline process.
- **Use the two whole storyboards in `engine/test/fixtures` as fixtures.** Their words are this project's own: never put a
  real person's script or transcript there.
- **Every route that takes an owner has a test that a second user gets 404**, and every human-only route a test
  that an API key and an OAuth client get 403.
- `npm test` needs no services. Run it, `npm run typecheck` and `npm run build` before calling work done.
- **`npm run smoke`** drives the whole product against the running local stack as a new user (sign-up, API key, MCP tools,
  upload, stills, approval, a real video, a note, finish). Run it after any change to jobs, auth, the worker or the MCP tools.
- **Verify the real path too.** Tests stand in for the pipeline; a change to jobs, themes or the worker is not done
  until a real job has run through the local stack and you have looked at what it made.

## Commits and pull requests

Commit only when the user asks; asking for a pull request includes its commits. One change per commit, in the present
tense, saying what the change does for the product. Never commit `.env`, `.pipeline/` or anything under a `dist/` or
`.next/`. The repository is public: never commit a user's footage, references, face, voice or notes about them.
