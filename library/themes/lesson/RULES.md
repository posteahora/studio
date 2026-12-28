# Chalkboard: how to edit with it

Explained at the board: chalk on a school board, markers on a white one, a drawing in light lines on blue.

## Three looks

Choose one for the whole video with `"variant"`. Every piece is drawn in all three; captions and transitions belong to one look, and
the check refuses those of another. Filters go with any.

| Look | What carries it | For |
|---|---|---|
| `slate` (default) | A school board with chalk dust, frames and words drawn by hand. | School subjects, languages, simple explaining |
| `marker` | A clean white board, frames and arrows by marker, pictures under round magnets. | Business, plans, workshops, ideas |
| `blueprint` | White lines on blue, corners that run over, dimensions with arrows. | Building, repair, products, how a thing works |

## Rules

- **The board shows what is explained now.** Lines are drawn while the words are said, in the order of the thought.
- **One bright chalk, one bright marker.** It marks the answer, not the decoration round it.
- **Never draw a wrong scheme.** Formulas, sizes and arrows say only what the speaker says; when a figure is not known, leave it out.
- **In `blueprint` a dimension names a real size, price or time.** Without a figure take another piece.
- **The face keeps its own light and colour.** A grade makes the room quieter, never the skin grey. The head is never cut: in a
  window the video gets smaller until the head and the shoulders fit.
- **Words stay modest.** Two rows of captions at most, and one word never takes the width of the screen. Hide the captions while a
  piece with words of its own is on.
- **No empty screens.** Fill a screen with the user's photographs and with what is said, down to the edge, never
  with giant type.
- **True figures only.** Lengths, areas and counts are as large as the figures say, from zero.
- **A filter adds no things.** What stands on the picture or on the glass is an overlay or a scene of its own.
- **Neighbouring moments never share a layout**, and the same piece never comes twice in one video.
- **Colours come from the set of the video**; never write a colour into a storyboard.

## What to begin with

`classroom` for the looks `slate` and `marker`, `workshop` for `blueprint`; `chalk-board`, `board-marker` or `blue-sheet` as captions. `sponge`, `marker_fills` and `drawing_unrolled` open a new part, `chalk_line`, `marker_edge` and `ruler_line` serve every day; `board_behind` holds the rule.

## Making something new

The moments are drawn once in `library/_shared/calm/`, and every look sets them in its own hand (fonts, plates, the way a picture is held)
in this theme's `kit.js`. What only one look has is drawn in the piece's own file with `make`, a drawing for each look.
