---
name: edit-talking-head
description: Use when editing a recorded clip of someone talking to the camera (a talking head, a raw take, "edit my video") with PosteAhora Studio, from the raw take to the finished video and the user's notes. For a video from a topic or a script with no footage, use make-video.
---

# Editing a talking head

The person carries this video. The edit is there to make their words land, and most of the time that means leaving them
alone. A few strong moves beat many small ones.

**Read one step at a time.** Each step has its own short page. Fetch it when you reach it, do it, then fetch the next
one: `contentskills_get_skill_file` `{"id": "edit-talking-head", "path": "steps/1-cut.md"}`. Do not read them all at
the start, and do not read `make-video`, `video-rules` or `reference` in full: a step names the one section it needs
(`contentskills_get_skill` `{"id": "reference", "section": "Footage projects"}`).

| Step | Page | You are done when |
| --- | --- | --- |
| 1. Cut the raw take | `steps/1-cut.md` | the scan of the cut is clean and the job `footage` has run |
| 2. Decide the moves | `steps/2-plan.md` | every move in the plan has a reason in the words |
| 3. Write the storyboard | `steps/3-storyboard.md`, then `steps/3b-graphics.md` for anything drawn | the save returns no `problems` |
| 4. Look at it | `steps/4-look.md` | you have seen a frame of every move and fixed what was wrong |
| 5. Ask for approval | `steps/5-approval.md` | the link is sent, and you have stopped |
| 6. Check the video | `steps/6-check.md` | the quality check passes and you have looked at its sheet |
| 7. Apply the notes | `steps/7-notes.md` | every open note is changed or answered |

Coming back to a project that exists: `contentskills_get_project`, then go straight to the step it is at. Notes on a
finished video are step 7 and need none of the earlier pages.

## What holds in every step

1. **Every move has a reason in the words.** A cut, a zoom, a caption accent, a layout, a graphic: say what the viewer
   would miss without it. No answer, no move.
2. **Nothing on the face**, and no word hidden behind the head so that it cannot be read.
3. **Nothing invented.** Every figure, label and title on screen was said by the speaker or given by the user.
4. **Only the user approves**, on the project page. There is no tool for it and no way round it.
5. **Judge by looking**, not by a passing check. The check catches broken rules, not a dull or a busy edit.

Before step 1, call `contentskills_get_settings`: `settings` is who the user is, `style` is their taste, and their taste
wins over the defaults in these pages. Long work is a job: `contentskills_start_job`, then `contentskills_get_job` about
every 20 seconds. One job per project at a time.
