# Step 3, continued: screens, overlays and other graphics

Everything drawn over the speaker or instead of them. Come back to `steps/3-storyboard.md` for the rest of the storyboard.

**Full screens.** One covers the speaker only where the viewer must remember a word, a number or an order, or see the thing
itself; the face comes back after it. About three or four in 30 seconds, with two or three overlays. Choose by job: open,
explain, prove or sell (`video-rules`, "A full screen earns its place"). Set `times` from the transcript so each word or item
lands as it is said, and hide the captions for those seconds. Prices, results and client's words only as the user gave them.

**Scenes with the person's own video** (category `moments` of the theme; only if the theme has no such category, those of `"slug": "shared"`, which wear its colours and fonts): for a few seconds the shot is a reel in a
feed, a clip in an editor, one of sixteen videos, a magazine cover, two people arguing. Two or three in 30 seconds, where the words
are about that. The entry takes `"cutaway": true`, 3 to 5 seconds, and a `captionTrack` entry with `"hide": true` for the same
seconds; no transition on its edges.

**3D** (category `three`, where the theme has scenes with the user's things): their reels on a ring, their app on a phone, their
product on its box. One in 30 seconds, for the thing the video is about, and only with the user's own photos, screenshots or
clips; ask for them when you plan. No picture, no scene: the check refuses the library's samples.

**Neighbours.** Before you save, list the moments in order with the kind of each: face, window, field under the face, round the
head, chest, type screen, diagram, 3D, scene with the video. No two in a row alike, no piece twice, at least five kinds in 30 seconds.

**Overlays: take, change or make.** An overlay shows a thing or an action (a price tag, a contract, a map); words alone are
a text effect. For every moment that needs one, in this order, without asking the user:
1. **Take** the piece whose thing is the one being said (`contentskills_list_library_items` with a `search` for it, then for its
   everyday synonyms). Not one that merely looks good, and not one of the last three videos' if another fits as well.
2. **Change** it when the thing is right and the details are not: its props first (words, figures, colours, the user's own photo or
   logo); then a copy of its code with the one part redrawn.
3. **Make** it when nothing shows that thing. Read `building-a-theme`; create the user's own theme on top of this one once
   (`contentskills_create_theme`), write the piece with `contentskills_save_piece` using the theme's kit, colours and motion, and
   set the storyboard's `theme` to it. Give it props for every word and figure and a description that names the thing, so the
   next video finds it. Draw stills at its start, middle and end before it goes to the user.
An object that stands on a dark field under the face takes `"raise": true` on its entry, so the picture moves up and the chin stays
clear; one that goes round the speaker takes the `"behind"` its description names. `times` say when each thing in it happens.
Tell the user in one line what you drew and why. If the service answers that it does not take your own pieces, use the nearest
library piece with changed props, or plain talking, and say what is missing. Never put a loosely related picture there instead.

**Graphics.**
- Set every prop that holds words or figures. A piece left alone shows its sample text ("Weekly views", 12, 18) as if
  the speaker had said it, and the check refuses it. `""` leaves a label out.
- Off the face, the hair and the forehead: 56 px of clear space round the face box, with the zoom it plays under.
- Behind the person (`"behind": "person"`) only when the word still reads with the head in front of it: a long word set
  above the head, or a shape. A five-letter word at head height becomes its first and last letters.
- Inside the safe zone: y 288 to 1470, x 120 to 850. That is clear on Instagram, TikTok and YouTube at once. If the user
  says the video is for one of them, set `"platforms"` (for example `["tiktok"]`); `video-rules` has each app's numbers.
  For an ad, set `"ads": true`: the app puts a button over the bottom, so stay above y 1248.
- One thing at a time. If two graphics are up together, one of them is not needed.
