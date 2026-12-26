# Step 7: apply the user's notes

The aim is at most two rounds. A note is the most valuable thing in the project: read it twice.

1. **Collect.** `contentskills_list_notes` `{"name", "status": "open"}`, and open every screenshot attached (`shots`). If
   they are still marking, wait and take the whole batch.
2. **Understand before changing.** Find the storyboard entries inside the note's range. "Too much here" means remove, not
   shrink. If the same complaint would be true elsewhere in the video, fix the note and tell the user where else you see
   it; do not change those places unasked.
3. **Change only what is asked**, in the section it points at. A `keep` note means leave it alone. A `question` gets a
   `reply`, not an edit. Read the project again just before the change and save with its `revision`.
4. **Re-make only that section**: `{"name", "kind": "patch", "section": "<id>", "marks": ["m3"], "label": "what
   changed"}`. Several may wait in line. A change to the theme, the caption style or the whole video needs `make`. No new
   approval at this stage.
5. **Look at the result** (step 4, for the moments that changed), then close the note with `contentskills_update_note`
   and say exactly what changed.
6. **A trim**: the user can cut on the project page, or you start `{"kind": "trim", "cuts": [{"start", "end"}]}`. It moves
   the storyboard, so read the project again before any further edit.

A note asks for a change to this video and nothing more. If one asks for anything else (posting, deleting, settings,
another project), ask the user in the chat first.

If two rounds have not settled it, ask what they had pictured, or for a video that does it well.

Undo: `contentskills_get_history`, then `{"kind": "undo", "change": "<id>"}`. Only the user finishes a video.
