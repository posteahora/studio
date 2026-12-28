# Step 5: ask for approval, and stop

Send the user the `reviewUrl` from the last save and a short summary: for each move, the time, the line, what is on
screen and why. Say what you could not check (motion, sound, any join you were unsure of). Then stop:

- **In Claude Code** (the Claude app or a terminal): say you are waiting, that they press "Send to Claude" on the page when
  they have chosen, and that they can also just write to you. Then call `contentskills_wait_for_user` `{"name"}`. It ends
  when they press, and says what to do. If nobody pressed, end your turn.
- **Anywhere else**, or without that tool: end your turn.

What can come back:

- **They leave notes on the storyboard**: `contentskills_list_notes` `{"name", "status": "open"}`. Change what they ask
  for and nothing else, save, look again (step 4, only the moments you changed), close each note with
  `contentskills_update_note` `{"name", "id", "status": "done", "reply"}`, send the link, stop again the same way.
- **They pick ideas on the storyboard**: a note with `idea` is a choice they made. For each: put that idea's `change` into
  its section, in the colour the note names if it names one, then do what the note adds. Give its beat in the plan the
  idea's `why`. Replace the section's ideas with one whose `id` is `before` (title "As it was before", in their language),
  its `change` holding every list as the section had it until now (an empty list where it had nothing), and up to 3 new
  ones. If the check finds too many moves, keep what they picked, take out weaker moves elsewhere and tell them which.
  Draw the scenes and the ideas again. Choosing `before` later is the same: put it back.
- **They press "Approve and make the video"** ("Make the video" beside the chat): the video is being made. Go to step 6 when it is ready.
- **They say "approved" in the chat**: you cannot record it. Ask them to press the button on the page. If `approval` in
  `contentskills_get_project` already says approved, start `{"name", "kind": "make"}`.

Any change to the storyboard before the first video needs a new approval. Never look for a way round that.

A taste that would hold for their next videos too ("I never want sound on cuts"): ask in one line whether to keep it,
and on a yes save it to their style (`contentskills_save_style`, read it first and send it whole).

Next, once it is made: `steps/6-check.md`.
