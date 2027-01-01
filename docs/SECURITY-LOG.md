# Security checks

Every security check of this repository gets a row here, newest first, whether it found something or not.

- **Weekly**, on Mondays: the past week's changes, and the dependencies against published advisories (`npm audit`).
- **Monthly**, on the 1st: the whole code base, against [SECURITY.md](SECURITY.md).

| Date | Check | Commit checked | Result |
|---|---|---|---|
| 2027-01-01 | Monthly: whole code base, and the dependencies | `8589a9c` | Problems found, all fixed: [#31](https://github.com/posteahora/studio/pull/31), [#32](https://github.com/posteahora/studio/pull/32). Dependencies: 0 known vulnerabilities. Not covered: a hosted install, the worker's Docker image, the pipeline's Python packages, and part of the pipeline's scripts and the playbooks in `skills/`. |
| 2026-12-28 | Weekly: changes since the first check, and the dependencies | `50fbb0d` | Problems found, all fixed: [#19](https://github.com/posteahora/studio/pull/19). Dependencies: 0 known vulnerabilities. Not covered: a hosted install, the worker's Docker image, and the pipeline's Python packages. |
| 2026-12-27 | One change: using the studio from Codex (agent tools, file storage on one computer) | `c401d75` | Problems found, all fixed: [#14](https://github.com/posteahora/studio/pull/14). One remaining limit, on uploads to PosteAhora, is described in SECURITY.md. Not covered: Windows and macOS. |
| 2026-12-26 | Whole code base (first check) | `e83cd18` (its id since the history was rewritten on 2026-12-27) | Problems found, all fixed: [#6](https://github.com/posteahora/studio/pull/6), [#7](https://github.com/posteahora/studio/pull/7), [#8](https://github.com/posteahora/studio/pull/8). Dependencies: 0 known vulnerabilities. Not covered: a hosted install, and the worker's Docker image. |

## What a result means

- **No new problems**: the check found nothing that was not already known and fixed.
- **Problems found, all fixed**: the fixes are in `main`, with links.
- **Fixes in progress**: something was found and is not fixed yet. What it is stays private until the fix is in `main`;
  then the row changes.

The checks are done by an AI agent (Claude) that did not write the code, following
[the procedure](../.claude/skills/security-audit/SKILL.md), and the maintainer reviews what it finds. This is not an
audit by an outside company, and no check can promise that nothing is left. A row speaks for the commit it names, not
for a changed copy or for how somebody hosts it.

Found something yourself? Please do not open a public issue with the details: open one that only asks for a private way
to report it.
