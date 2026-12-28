# Magazine: how to edit with it

A page of a quiet magazine: an upright serif and its italic, much paper, a photograph down to the edge, one dash of colour.

## Rules

- **One dash of colour on a screen**: under the title, on the best column, behind one word. Two accents at once mark nothing.
- **The italic is a second voice**: the second row of a title, a note, a caption of a picture. Never a whole paragraph.
- **A photograph goes to the edge** of the frame, not into a small box in the middle of the paper.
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

`paper_room` for a calm story, `grade_clean` for everything else; `strip` or `reading` carries a whole video, `pull-quote` and `navy` come once. `page_turned` opens a new part, `thin_line` serves every day.

## Making something new

The pieces of the seven restrained themes (magazine, notes, report, planner, label, cover, signs) are the same moments, each set in
its theme's own hand: the drawings are in `library/_shared/calm/`, the hand (fonts, plates, rules, the way a picture is held) in this
theme's `kit.js`. A new piece is drawn there once and gets a file here that hands it over; a piece only this theme has is drawn in
its own file with `make` from `kit.js`.
