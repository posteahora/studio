# Step 1: cut the raw take

The goal is a take with no dead air and no mistakes that still sounds like a person breathing.

1. **Project and upload.** `contentskills_create_project` `{"name"}`, then `contentskills_create_upload_url` with
   `"path": "raw/<file>"`, PUT the bytes, `contentskills_complete_upload`.
2. **List before cutting.** `contentskills_start_job` `{"name", "kind": "cut", "raw": "raw/<file>", "list": true}`. Read
   the numbered transcript in the job's `log`, and look for what the detector misses: false starts, a sentence begun
   again in other words, a thought that goes nowhere. The log says which
   language was heard (Spanish, Portuguese and English are tested): if it is not the one spoken, or the words make no
   sense, stop and tell the user. Every later step stands on these words.
3. **Cut.** The same job without `"list"`, with your decisions: `"drop": "12-15,40"` and `"keep"` (word numbers),
   `"sounds": "12.3-12.9"` (seconds, for a cough or a click the log reports). Of two takes of one line keep the later
   one, unless the earlier is clearly better said.
4. **Read the end of the log.** Read each line under "how the sentence now reads across the join": a cut that takes
   the sense with it is worse than the mistake. "Scan of the cut" must be clean, or list only what you mean to keep. Cut
   again until it is. Never clip the end of a sentence, and keep a pause the speaker uses to make a point (`"keep"`, or
   a larger `"gap"`).
5. **Prepare.** `{"name", "kind": "footage"}`. It finds the face and writes a starter storyboard. A clip that is already
   edited, or a few seconds long, skips the cut: `"uncut": true` with `"video": "raw/<file>"`, and say so.

Tell the user in one line how long the take was before and after and what went. You measured the sound, you did not hear
it: name the joins you are unsure of.

More dials (`gap`, `padEnd`, `tight`, `relevel`): `reference`, section "Footage projects".

Next: `steps/2-plan.md`.
