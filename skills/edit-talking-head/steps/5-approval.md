# Step 5: ask for approval, and stop

Send the user the `reviewUrl` from the last save and a short summary: for each move, the time, the line, what is on
screen and why. Say what you could not check (motion, sound, any join you were unsure of). Then **end your turn**.

- **They leave notes on the storyboard**: `contentskills_list_notes` `{"name", "status": "open"}`. Change what they ask
  for and nothing else, save, look again (step 4, only the moments you changed), close each note with
  `contentskills_update_note` `{"name", "id", "status": "done", "reply"}`, send the link, stop again.
- **They press "Approve and make the video"**: the video is being made. Go to step 6 when it is ready.
- **They say "approved" in the chat**: you cannot record it. Ask them to press the button on the page. If `approval` in
  `contentskills_get_project` already says approved, start `{"name", "kind": "make"}`.

Any change to the storyboard before the first video needs a new approval. Never look for a way round that.

A taste that would hold for their next videos too ("I never want sound on cuts"): ask in one line whether to keep it,
and on a yes save it to their style (`contentskills_save_style`, read it first and send it whole).

Next, once it is made: `steps/6-check.md`.
