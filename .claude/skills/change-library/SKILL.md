---
name: change-library
description: For contributors changing this repository. What to run after changing library/, pipeline/, templates/ or skills/, and how to add a base theme. Use for "add a theme", "new piece", "new effect", "change a check rule".
---

# Change the library or the pipeline

## After changing the library or the pipeline

```sh
npm run pipeline:sync     # library/, pipeline/, templates/ … → .pipeline/ (npm start and npm run dev do this themselves)
npm run library:build     # themes, pieces, effects, templates and skills → catalog.gen.json
npm run theme:covers -- <theme|shared|all> --only <category>/<id>   # the stills on the card of a piece or caption style that looks different now, one per look
npm run engine:sync       # pipeline/timeline.js, sections.js, settings defaults, example storyboards → vendor/
npm run library:upload    # preview clips and sounds → the public library bucket (the hosted service only)
```

Then `npm test`: the fixture tests say what moved. A new pipeline command is a new job kind; a new check rule in
`pipeline/check.mjs` is ported into `engine/src/check.ts`, so the API answers as the pipeline will.

- One effect, caption style, graphic or transition: `npm run effect:bench -- <item>` shows it on several clips, before and after
  (`CONTRIBUTING.md`, "Improving an effect"). Its status is in `library/quality.json`; `passed` and `hidden` are the user's call.
- `npm test` does not run the pipeline's own tests: run `node --test pipeline/*.test.mjs` too.
- Adding a base theme: `CONTRIBUTING.md`, "Adding a base theme", and `docs/BUILDING-A-THEME.md`.
- Anything that comes from another project carries its licence beside the file and is listed in `THIRD_PARTY_NOTICES.md`.
- A change to how a video looks is not done until you have made a real one and looked at it, before and after.
