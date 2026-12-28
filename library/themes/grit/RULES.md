# Grunge: how to edit with it

Rough and by hand: a zine from a copier, strips of tape with a marker on them, posters torn off a wall.

## Three looks

Choose one for the whole video with `"variant"`. Every piece is drawn in all three; captions and transitions belong to one look, and
the check refuses those of another. Filters go with any.

| Look | What carries it | For |
|---|---|---|
| `zine` (default) | White paper with the dirt of a copier, words on black strips, pictures torn out. | Strong opinions, music, small brands |
| `tape` | A black wall, strips of tape in the colours of the set, words written with a marker. | Sport, backstage, crafts, sales |
| `street` | A wall with posters torn off layer by layer, stencil letters. | Events, the city, streetwear, food in the street |

## Rules

- **Rough is the ground, never the reading.** Dirt, tears and tape stand round the words; the letters themselves are whole and plain.
- **One strip of tape or one torn sheet carries one thought.** Three of them on a screen are a mess, not a style.
- **A marker underlines what is being said now**, once in a phrase.
- **In `zine` black and white do the work** and the bright colour comes once; in `tape` the tape is the colour; in `street` the poster is.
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

`bare_wall` for the look `zine`, `basement` for `tape`, `garage_lamp` for `street`; `copied-strips`, `taped-line` or `torn-poster` as captions. `copier_light`, `taped_over` and `poster_layers` open a new part, `next_copy` and `one_tape` serve every day; `photocopied` holds one strong line.

## Making something new

The moments are drawn once in `library/_shared/calm/`, and every look sets them in its own hand (fonts, plates, the way a picture is held)
in this theme's `kit.js`; paper, tape and prints come from `library/_shared/calm/craft.js`. What only one look has is drawn in the piece's
own file with `make`, a drawing for each look.
