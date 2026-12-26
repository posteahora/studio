---
name: change-worker
description: For contributors changing this repository. The rules for the render worker, job kinds and how the pipeline is run. Use before touching packages/worker-render, a job kind, or what a job writes to disk.
---

# Change the render worker or a job

## Rules for the worker

- **The pipeline is run, not reimplemented.** A job kind maps to the script for it in `pipeline/`
  (`worker-render/src/commands.ts`). If the pipeline's behaviour is wrong, fix it in `pipeline/`.
- **It runs from a copy, `.pipeline/`**, never from the tracked folders: a job writes a user's private theme, music
  and style into the pipeline's folders while it runs and the worker sweeps them out again. `npm start` and
  `npm run dev` bring the copy up to date (`scripts/pipeline-sync.mjs`); the worker image is built from the same folders.
- **One job per worker at a time.** The pipeline keeps one folder per project name and uses every core.
  On one computer (`npm start`) there are two such workers in the one process: a line for long jobs (a make, a cut) in
  `.pipeline/` and a line for short ones (`isQuickKind` in `commands.ts`: the storyboard's pictures, a trim) in
  `.pipeline-quick/`, a second copy with the installed tools linked. Two jobs never share a run folder, and a project
  still has one job at a time, whichever line it is in (`handOff` sends its next job to the line it belongs to).
- **The pipeline process gets a scrubbed environment** (`pipelineEnv`): never the database URL, the storage key or
  Redis. A key it needs (ElevenLabs) is added for the one job that uses it.
- **What a job leaves behind is removed**: the project folder, a custom theme's folder, the settings and style
  files. Only the frame cache is kept, per project.
- **A job runs the storyboard it was started on** (`jobs.revision`, read from `project_revisions`), never the current
  one: what runs is what the API checked. Theme names are checked again in the worker, because they become folder names.
- **A job says it is alive** (`heartbeat_at`); the API fails one that has gone quiet, so a dead worker cannot block a project.
- **Before each job the worker sweeps** the pipeline folder of anything that is not the pipeline's own.
- **A job always ends.** It is claimed once, has a time limit, and is marked `failed` with a readable reason if
  anything throws. Whatever it made before failing is still stored.
- **The workers run other people's code** (pieces are JavaScript, transitions are GLSL, `clip` opens web pages).
  Treat the worker as hostile territory: no route to private networks, nothing secret on its disk.
- **A private theme's Python and caption styles are different in kind.** Pieces run in Chrome's sandbox and shaders
  on the GPU; a theme's `theme_effects.py` and `theme_transitions.py` run inside the pipeline's own process, and so
  does its `captions/styles.js`, which the pipeline imports itself (`pipeline/cache.mjs`). They are accepted and
  written out only with `ALLOW_THEME_PYTHON=true` (API and worker): always on a person's own computer (`npm start`),
  and on a hosted service only once every job runs in a container of its own. A new kind of theme file that Node or
  Python reads goes in `IN_PROCESS_THEME_KINDS` (`shared/src/theme-files.ts`).

## A new job kind

A new migration for `jobs_kind_check` (never edit an applied one), `JobKind` in `db` and `api-schema`, its preconditions
in `job.service.ts`, its command in `worker-render/src/commands.ts` (add it to `QUICK_KINDS` there if it takes seconds),
and its label in the web app's `renders.tsx`.

## Before you call it done

Tests stand in for the pipeline. Run a real job through the local stack (`npm start`, or `npm run dev`), run
`npm run smoke`, and look at what the job made.
