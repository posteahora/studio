# Signal: how to edit with it

Light on a dark screen: panels of an interface, one colour of a terminal, neon over an evening sea.

## Three looks

Choose one for the whole video with `"variant"`. Every piece is drawn in all three; captions and transitions belong to one look, and
the check refuses those of another. Filters go with any.

| Look | What carries it | For |
|---|---|---|
| `bridge` (default) | A dark ground, panels with a cut corner in thin lit lines, scales and corner marks. | Technology, science, cars, artificial intelligence |
| `terminal` | One colour of light on black, frames of a console, words that are typed. | Programmers, tools, automation, tutorials |
| `coast` | A low sun over the sea, letters of neon, dark plates with a bright edge. | Music, travel, games, events |

## Rules

- **One thing is lit.** The dark ground is quiet, and the bright colour stands on what is being said now. Everything lit is nothing lit.
- **An instrument shows a true thing.** Scales, marks and readouts name the speaker's own figures and steps; never fill a panel with made-up data.
- **In `terminal` there is one colour of light**, and a line is typed once. Show only commands and code the user gave.
- **In `coast` neon is for a few words**, two or three in a line; everything longer stands white on a dark plate.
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

`screen_glow` for the look `bridge`, `dark_desk` for `terminal`, `sea_evening` for `coast`; `cut-corners`, `command-line` or `neon-letters` as captions. `screen_switches`, `typed_over` and `sun_sets` open a new part, `signal_line`, `next_line` and `horizon_line` serve every day; `signal_wall` holds the main thought.

## Making something new

The moments are drawn once in `library/_shared/calm/`, and every look sets them in its own hand (fonts, plates, the way a picture is held)
in this theme's `kit.js`. What only one look has is drawn in the piece's own file with `make`, a drawing for each look.
