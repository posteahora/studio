# Nordic: how to edit with it

Calm is the point of this theme: thin letters, one hairline, a lot of air, and pictures that look as if nobody had touched
them. It is loud through size, never through weight, colour or speed.

## Two looks

Choose one for the whole video with `"variant"`; the check refuses pieces, captions, transitions and moments of the other.

| Look | What carries it | For |
|---|---|---|
| `line` (default) | The video fills the frame. One hairline leads the words: small ones above it, large ones below. | Talking to camera, advice, stories |
| `window` | The video is a window on a sheet of paper. Words cross its edge, dark on the paper and white on the picture. | Interiors, products, portfolios |

Frosted glass (`moments/glass-*`, the filters `glass_*`) goes with both.

## Rules

- **The face keeps its live, natural light and colour.** The base look is `grade_clean`. A quieter grade (`quiet_room`,
  `linen`, `north_morning`) is a choice for a reason, and none of them touches the head.
- **The head is never cut.** When the video goes into a window it gets smaller until the head and the shoulders fit.
- **A line or a plate fits the words that are on screen now** and moves on together with the next row.
- **One small size and one large size** on a screen, plus at most one giant figure. Rows stand close: the step is 1.07 of
  the size.
- **A filter adds no things.** What stands on the glass is an overlay or a scene of its own.
- **Real pictures only.** The pieces that show pictures take the user's own; the check says how many. The drawn places in
  the library are samples.
- **Two neighbouring moments never have the same layout**, and a transition stands between two different pictures.
- One accent at a time: when a scene brings words, the captions are hidden.

## Drawing a new piece

Words, lines, windows and glass: `draw.js` (its header explains the tools). Figures: `charts.js` with it. 3D: `solid.js`.
A piece is a drawing for a second: `piece(defaults, {draw(k, props, t), beats})`, on a sheet 360 wide, with 24 as its margin.
`beats` are the seconds at which something is said; `times` in a storyboard moves them to the words. Put
`says: true` into its `meta`: then the check asks for every one of its words. Mark its catalog entry with the look it is
drawn for (`"variant"`) and the pictures it needs (`"images"`).
