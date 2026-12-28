# Planner: how to edit with it

Index cards with tabs in soft colours, boxes to tick, rounded corners and dark, calm letters.

## Rules

- **One card, one thing.** A task, a day, a step. If a second thought is needed, it is the next card.
- **A tick is given when the thing is said to be done**, not for decoration.
- **Soft colours are grounds**, letters are always dark on them; a thin line or a small figure is never drawn in a pale colour.
- **The face keeps its own light and colour.** A grade makes the room quieter, never the skin grey. The head is never cut: in a
  window the video gets smaller until the head and the shoulders fit.
- **Words stay modest.** Two rows of captions at most, and one word never takes the width of the screen. Hide the captions while a
  piece with words of its own is on.
- **Restrained is not empty.** Fill a screen with the user's photographs and with what is said, down to the edge; never with
  ornaments, patterns or giant type.
- **True figures only.** Lengths, areas and counts are as large as the figures say, from zero.
- **A filter adds no things.** What stands on the picture or on the glass is an overlay or a scene of its own.
- **Neighbouring moments never share a layout**, and the same piece never comes twice in one video.
- **Colours come from the set of the video**; never write a colour into a storyboard.

## What to begin with

`light_room` for a whole video, `card_window` for the main thought; `tab-card` or `soft-mark` as captions, `main-task` once. `next_card` opens a new part, `next_day` serves every day.

## Making something new

The pieces of the seven restrained themes (magazine, notes, report, planner, label, cover, signs) are the same moments, each set in
its theme's own hand: the drawings are in `library/_shared/calm/`, the hand (fonts, plates, rules, the way a picture is held) in this
theme's `kit.js`. A new piece is drawn there once and gets a file here that hands it over; a piece only this theme has is drawn in
its own file with `make` from `kit.js`.
