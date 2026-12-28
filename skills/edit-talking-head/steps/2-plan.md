# Step 2: decide the moves

Do this from the words alone, before you open the library. Get them with `contentskills_get_words`.

1. **Say the video in one sentence.** What should the viewer remember tomorrow?
2. **Mark the few words that carry it**: the hook, the turn, the number, the payoff, the ask. In 30 seconds there are
   perhaps four to eight. Everything else is the person talking, and that is not a gap to be filled.
3. **Give each marked word the smallest move that makes it land.** Try them in this order and stop at the first that
   does the job:
   - nothing: the face and the voice already carry it;
   - a caption accent on the word;
   - a push in towards the face, for a turn or something personal;
   - a layout change, to make room for one thing worth seeing;
   - a graphic: a number that was said, a thing that is hard to picture, a product that was named;
   - a full-screen picture, for the one idea the video is about.
4. **Write the reason.** One line: what the viewer would miss without this move. "It keeps things moving" and "for
   variety" are not reasons.
5. **Vary the frame.** Two marked moments in a row are never built the same way (`video-rules`, "Neighbours never share a
   layout"): change the kind of one of them, do not add a third.
6. **Take moves out.** Read the plan again and drop the weakest third. Two moves next to each other weaken both.

## What the check enforces

- Every beat that is not `"talk"` has a `"why"`.
- At most one move per 2 seconds on average. That is a ceiling, not a target: most good edits stay well under it.
- No stretch longer than 8 seconds without a move. If nothing in 8 seconds deserves one, trim the stretch (step 1).

Moves that start within 0.3 s of each other count as one: a layout and the graphic it makes room for are one move. A
hard punch on a jump cut (`"rampIn": 0`) hides the cut and is not counted, nor is the return to full frame.

There is no quota of pictures, no minimum number of kinds and no limit on plain talking. Those rules are for faceless
videos.

## The plan

```json
{"beats": [
  {"at": 0.1, "said": "I post to four networks", "kind": "talk"},
  {"at": 2.0, "said": "in ten minutes a week", "idea": "it is quick", "visual": "a big 10 above the speaker",
   "kind": "text", "piece": "overlays/stat", "why": "the number is the promise of the video"},
  {"at": 4.4, "said": "and I never upload twice", "kind": "talk"}
]}
```

`kind`: `talk`, `text`, `ui`, `diagram`, `chart`, `object`, `demo`, `footage`. A beat is a phrase, and `at` is when it
starts. A zoom or a caption accent needs no beat of its own; its reason goes in your summary to the user.

If the user gave a reference video, take its principles (how often it moves, on which words, how calm the captions are),
never its graphics, footage or text. How to study one: `make-video`, section "When the user gives a reference".

Next: `steps/3-storyboard.md`.
