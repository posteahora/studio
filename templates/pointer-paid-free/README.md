# pointer-paid-free: "this costs 20, but this is free"

A talking-head comparison of paid tools and their free replacements. For each pair, a window with two things hangs above the
speaker's head. The speaker points at each one, and it comes into focus on the word.

| When | In the window, left | In the window, right |
|---|---|---|
| A round starts | the paid tool, blurred | the free tool, blurred |
| "This costs 20 a month…" | sharpens: "Paid", logo, name and "$20/mo" | still blurred |
| "…but this is free" | the price is crossed out | sharpens and turns green: "Free", logo, name and "$0" |
| The next round | a new blurred pair, same window | |
| Closing ask (optional) | the window is gone; the ask stands above the head as a label | |

There are no captions: the window carries the names and the prices. It is the sibling of
[pointer-bad-good-great](../pointer-bad-good-great/), drawn with the same App screens (`ui/apps`).

```sh
cp templates/pointer-paid-free/example.json my-swaps.json     # fill it in
npm run template pointer-paid-free my-swaps.json my-swaps
npm run frames my-swaps 1 3 6 -- --sheet                      # check the layout
npm run make my-swaps -- --scale 1
```

## The script it expects

1. **Opening line** (optional, about 2.5 s): "Stop paying for subscriptions you barely use." The first pair is already
   up, blurred, while it is said.
2. **Each round**, about 3 to 4 s, one sentence per pair: "This costs 20 a month" with a point up to the left tile,
   "but this is free" with a point up to the right one. The tools do not have to be named aloud: the tiles name them.
3. **Closing ask**, about 4 s ("follow and comment FREE and I'll DM you the list"). Optional.

A tile is placed by what is heard: the paid one by its price ("$20/mo" by "20"), the free one by the word "free". It
sharpens on the pointing word that opens the phrase ("**this** costs 20", "but **this** is free"), which is when the
hand goes up; when there is no such word, on the price or on "free" itself. When a price is not heard right, the build
stops and prints the words with their times: give that tile `"at"` (seconds) or `"says"` (the word that is said).

The script may also say all the prices first and the free tools after ("this costs 20, 99, 30 … but these are free");
then give every tile its `"at"`, since one sentence no longer holds one pair.

## Recording

The window ends at y 876, and the picture is lowered until your hair is under it. Record with the phone far enough back that
the top of your hair is a third of the way down the frame or lower, with your hands free to point up at the two spots (x 310 and
770). The build warns when lowering would put your chin where the app writes its own caption.

## What you supply

- Per round: the `paid` tool (`name`, `price` as it should read, `picture`) and the `free` one (`name`, `picture`).
  The price is required and never guessed; the free tile reads "$0" unless you give it a `price`.
- `pictures` in place of `picture` for two tools used together: both logos side by side.
- A picture is shown whole on white, which suits a logo (only one you may show); a photo takes `"logo": false` and fills its
  place. Without a picture the tile shows the name's first letter.
- `topic` (for the video, or on a round): what the window is called, "Paid or free" without it.

## The rules

- **Two places, never moved.** Paid on the left, free on the right. Every round uses the same two spots, so the eye learns
  where to look.
- **Blurred until pointed at.** Both are on screen from the round's first frame, out of focus. Each sharpens in 0.4 s, from
  two frames before its word (`LEAD` in `build.mjs`, 0.07 s).
- **The price is the point.** It is the largest thing in the tile; the paid one is crossed out as the free one shows.
- **Hard cuts between rounds.** The pair swaps in one frame, in the pause before its sentence (at most 0.45 s before
  the speaker points, `HOLD` in `build.mjs`), never over the end of the sentence before.
- **The face is never covered.** The window hangs above the hair.
- **True prices.** A price on a tile is one the speaker says or the user gave. None is invented.
- **Pace.** About 3.5 s a round; five rounds, an opening line and a closing ask make a 25 s video.
