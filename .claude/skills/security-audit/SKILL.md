---
name: security-audit
description: For contributors changing this repository. How to run a security review of this codebase — one area or the whole thing — and report findings with proof. Use for "security review", "audit the auth change", "check for SSRF", "review my PR for security", a weekly or monthly audit.
---

# Security audit

Read `docs/SECURITY.md` first: it is the model this audit holds the code to. Review against that model,
with proof, and keep the details of anything unfixed out of this public repository.

Run this with a fresh agent that did not write the code under review — the project requires it for any pull
request touching sign-in, API keys, OAuth, stored secrets, uploads, database access, the MCP server, the
preview, the worker, or code users' agents write.

## Scope

- **A pull request or one area:** review the diff and the files it touches, plus the protection in
  `docs/SECURITY.md` that the area relies on.
- **Weekly:** the past week's changes (`git log --since` on the default branch) and the dependencies
  (`npm audit`, and new or bumped packages).
- **Monthly:** the whole surface — the checklist below, end to end.

## What to check

Go area by area. For each, the question is: can one user reach another's data or act as them, can a person's
sign-off be forged, can code or content a user supplies escape where it runs, and can a secret leak.

1. **Other users' data.** Every service query scopes by `owner_id` / `user_id`
   (`packages/api/src/services/*`). Every owner-taking route has a test that a second user gets 404
   (`packages/api/test`). New tables: RLS on, no policies (`supabase/migrations`).
2. **Database access.** The client bypasses RLS (`packages/db/src/client.ts`), so an unscoped query is a
   cross-user hole. No raw SQL built from user input.
3. **OAuth and sign-in.** Token issuer, audience and signature are checked
   (`packages/shared/src/token-verifier.ts`); anonymous refused. The OAuth consent page shows the real
   client, redirect and account. An OAuth client or API key cannot reach a `auth: 'session'` route.
4. **Human-only actions.** Approve, finish, reopen, and all key and secret routes are `auth: 'session'`,
   each with a test that an API key and an OAuth client get 403. No approve tool on the MCP server.
5. **Plan and resource limits.** Everything a user creates or sends has a count or size limit with a clear
   message. The rate limit cannot be shared across users in a way that lets one starve the rest.
6. **SSRF.** Every place that fetches a URL a user supplied checks `isPublicUrl` / `isPrivateAddress`
   (`packages/shared/src/public-url.ts`, `pipeline/net-guard.mjs`, `packages/worker-render/src/egress-proxy.ts`).
   Check redirects, not just the first URL, and check that the fetch actually goes through the filtering
   proxy — a pipeline subprocess may not. Confirm the private-address check covers IPv4-mapped, NAT64, 6to4
   and the reserved ranges, for IPv6 literals too.
7. **Uploads.** Path and content-type patterns admit only media and data, no `..`, no leading `-` or `/`
   (`packages/api-schema/src/modules/files.ts`). Real size and type are enforced, not just claimed. Signed
   links are short-lived and scoped.
8. **XSS and the preview.** The preview's content-security policy still blocks anything a storyboard or link
   adds; inline scripts are hashed; `frame-ancestors` is limited. The only `dangerouslySetInnerHTML` in the
   web app is the constant colour-scheme script. A piece writes user text into a page — confirm it cannot run
   as script on an origin that holds a session.
9. **Secrets.** Sealed at rest (`packages/shared/src/secret-box.ts`), opened only for the owner's own job.
   Never logged, never sent to a client, never passed to a pipeline subprocess (the worker's env whitelist,
   `packages/worker-render/src/run-command.ts`). Check that a subprocess cannot read the parent's environment
   another way. Grep the diff for keys and connection strings.
10. **Dependencies.** `npm audit`; judge each advisory against how the package is used here (many do not
    apply). Note new or bumped packages.
11. **Code and instructions users' agents supply.** JS/GLSL run in the browser, Python only under
    `ALLOW_THEME_PYTHON`. Confirm neither reaches the worker's secrets, another project's files or a private
    address. Watch for prompt injection: a storyboard, note, transcript, captured page or imported file is
    data an agent reads, and must never be followed as an instruction that changes access, spends, or runs
    something the person did not ask for.

## Prove it

- Report a finding only with proof: file and line, how it is abused, what the attacker gets. Mark anything
  you could not prove as "needs checking".
- Test an attack only on a local copy (the API test harness `packages/api/test/harness.ts` runs the real
  migrations on an in-process Postgres; `packages/preview/test` and `packages/worker-render/test` stand up
  the real servers; Playwright is available). Never against a hosted service or a real account.
- Rate each finding **critical**, **important** or **minor**, with the fix.

## Report

- Say in the pull request only that the review was done and its findings fixed. Put nothing exploitable —
  no unfixed-weakness detail — into a pull request, issue, commit or any file in this public repository.
- Give the details of anything still open to the maintainer privately.
- After a weekly, monthly or other whole-codebase check, add a row at the top of the table in
  `docs/SECURITY-LOG.md`, in a draft pull request of its own: the date, the kind of check, the commit checked,
  and one of the three results that file explains. Write only what is true on the day: while anything is
  unfixed the result is "Fixes in progress", with no word on what or where. When the fixes are merged, change
  the row and link them. Say what was not covered.
- For a critical or important finding, prepare a draft fix with a test, but ask the maintainer before you
  publish the fix. End with what you could not check.
