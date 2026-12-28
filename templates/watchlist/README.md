# watchlist: "videos to watch" listicle

A talking-head list of recommended videos. One small **window** hangs above the speaker's head for the whole list:

| When | On screen |
|---|---|
| Hook (until the first number is spoken) | the window with a short clip playing beside the title, and "5 videos" at its right |
| Each item | the same window with that video: picture, length, title, channel, views; "2 of 5" at its right |
| Closing ask | the speaker again, under the title (or `cta.lines`) as a label |

Captions run **under the chin**, above the app's own caption. Where the head stands too low for that, they are left out
while the window is up, and the build says so.

```sh
cp templates/watchlist/example.json my-watchlist.json     # fill it in
npm run template watchlist my-watchlist.json my-watchlist
npm run frames my-watchlist 1 5 12 -- --sheet             # check the layout
npm run make my-watchlist -- --scale 1
```

## The script it expects

1. **Hook**, about 2.5 s: the promise in one line ("5 videos to watch this weekend").
2. **Each item**, about 5 s: the number, then the video's exact title, then one benefit line that starts "The video that…".
3. **Closing ask**, about 3 s ("save these for later and follow for more"). Optional.

The number word is what places each card, so say it clearly and on its own. When it is not heard right, the build stops and
prints the words with their times: give that item `"at"` (seconds) or `"says"` (the word that opens it).

## Recording

The window ends at y 776, and the picture is lowered until your hair is under it. Record with the phone far enough back
that your head is about a quarter of the frame's height: then the captions fit under your chin too.

## What you supply

- `hook.clip`: any few seconds of moving picture (it is cropped to the picture's place and looped; six seconds at most). Motion matters here: see below.
- Per item: the `thumbnail` picture and the `title`, `channel`, `views`, `age` and `duration` as YouTube shows them
  (copy them from the video's page; never invent numbers). `avatar` is the channel's picture; without it the
  channel's name stands alone.

## The rules

- **One window, one place.** The hook clip and the videos share the same window (App screens, `moments/watch-next`). The
  face is never covered.
- **Hard cuts.** Every swap takes exactly one frame, and the new video is there whole: nothing slides or fades in.
- **The window leads the voice.** A video lands two frames before its number is spoken (`LEAD` in `build.mjs`, 0.07 s).
- **The window is never empty.** A video stays until the next one replaces it.
- **The hook picture moves.** A still there reads as a screenshot; a clip that keeps changing holds the eye. That is why
  the hook takes a clip rather than a picture. Without either, the speaker opens under the title.
- **Pace.** About 5 s an item (4.5 to 7 s).
