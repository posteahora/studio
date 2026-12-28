# pointer-bad-good-great: "bad, good, great" ranking

A talking-head ranking. For each question, a window with three things hangs above the speaker's head. The speaker points at
each one and names it, and it comes into focus on the word.

| When | In the window |
|---|---|
| A round starts | the question at the top ("For Writing?"), three pictures out of focus |
| The speaker names the bad one | the left one sharpens, with its name and "Bad" |
| …the good one, then the great one | the middle one, then the right one, which rises and turns green |
| The next round | the next question and three new pictures out of focus, in the same window |
| Closing ask (optional) | the window is gone; the ask stands above the head as a label |

There are no captions: the window carries the words.

```sh
cp templates/pointer-bad-good-great/example.json my-ranking.json     # fill it in
npm run template pointer-bad-good-great my-ranking.json my-ranking
npm run frames my-ranking 1 3 6 -- --sheet                           # check the layout
npm run make my-ranking -- --scale 1
```

## The script it expects

1. **Each round**, about 4.5 s: the question in three words or fewer ("For writing?"), then the three names, bad to
   great, each with a point: left hand up to the left tile, a finger to the middle one, right hand to the right one.
2. **Closing ask**, about 3 s ("follow and comment TOOLS and I'll DM you"). Optional.

No hook line is needed: a question over three blurred pictures on the first frame is the hook. The viewer waits to see
each one.

Each tile is placed by its name being heard, so say the names clearly. When one is not heard right, the build stops and
prints the words with their times: give that tile `"at"` (seconds) or `"says"` (the word that is said).

## Recording

The window ends at y 876, and the picture is lowered until your hair is under it. Record with the phone far enough back that
the top of your hair is a third of the way down the frame or lower, with your hands free to point up at the three spots. The build
warns when lowering would put your chin where the app writes its own caption.

## What you supply

- Per round: the `topic` and three `tiers` in the order bad, good, great.
- Per tile: the `name` and a `picture`. It is shown whole on white, which suits a logo (only one you may show); a photo takes
  `"logo": false` and fills its place. Without a picture the tile shows the name's first letter.

## The rules

- **Three places, never moved.** Bad on the left, good in the middle, great on the right. Every round uses the same three
  spots, so the eye learns where to look.
- **Blurred until named.** All three are on screen from the round's first frame, out of focus. Each sharpens in 0.4 s, from
  two frames before its name is spoken (`LEAD` in `build.mjs`, 0.07 s). The blur is the hook: it shows that an answer is coming.
- **Only the best one moves.** It rises a little and turns green; the other two stay level.
- **Hard cuts between rounds.** The window stays; the question and the three things swap in one frame.
- **The face is never covered.** The window hangs above the hair.
- **Pace.** About 4.5 s a round (3.5 to 6 s); five or six rounds make a 30 s video.
