# Step 4: look at it before the user does

Pictures only at this step: no `make`, no `preview`, no full quality check. It takes seconds, and it is what saves a
round of notes.

1. **Draw every move once.** `contentskills_start_job` `{"name", "kind": "frames", "mode": "moments", "seconds": [...]}`
   with the middle of each move's slot, up to 12 on one sheet. For a longer video take the strongest twelve.
2. **Open the sheet** and go through it at phone size:
   - Can you read every word in one glance, captions included?
   - Is the face clear, with its hair and forehead, and below y 288 in every window?
   - Does any word lose letters behind the head or past the edge?
   - Is every figure and label something the speaker said?
   - Has the graphic finished arriving at the middle of its slot?
   - Does a frame hold one idea, or do two things compete?
   - Do captions and a graphic say the same words?
3. **Picture the frame without each graphic.** If the line lands as well, delete the graphic.
4. **Fix and draw again only the moments you changed.**
5. **Draw the storyboard's frames** for the user's page: `{"kind": "frames", "mode": "scenes"}`.
6. **Draw the ideas**: `{"kind": "frames", "mode": "ideas"}`. Open the pictures (`contentskills_list_files` with prefix
   `out/review/ideas/`) and put each through the same questions. Fix or drop one that fails: a bad idea costs the user a round.

You cannot see motion or hear sound here. Say so rather than calling them good.

Next: `steps/5-approval.md`.
