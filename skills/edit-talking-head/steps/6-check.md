# Step 6: check the finished video

`make` ends with the quality check.

1. **It failed**: read each finding and its `fix` in the job's `log`, change the storyboard and make again. The playbook
   `quality-check` explains every finding. Never pass `"qaWarn": true` unless the user accepts the finding.
2. **It passed**: open `out/qa.png` anyway. The check does not notice an invented figure, a word hidden behind the
   head, a graphic on the hair, or an edit that is simply too busy.
3. **Look at the joins and the moves in motion.** `{"kind": "frames", "mode": "run", "from", "to", "fps": 6}` over half
   a second either side of the two or three biggest moves and of any jump cut without a move on it. A jump cut should
   look meant; a move should arrive, not stop dead.
4. **Three rounds at most.** If something is still wrong after three, tell the user what it is and what you tried.

5. **Write the text for the post** if the project has no `postText`: one to three short sentences in the user's own words
   and language, the hook first, no hashtags unless they use them. `contentskills_update_project` `{"name", "postText"}`.
   They find it under "Publish" on the project page, change it and publish it themselves.

Then send the user to the project page to watch it, with one line on what you could not judge: you did not hear the
sound or see it play.

Next, when they leave notes: `steps/7-notes.md`.
