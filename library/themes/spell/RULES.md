# Spell: how to edit with it

A school of magic, by its things only: ink on parchment, a night full of candles, a newspaper whose photographs live.

## Three looks

Choose one for the whole video with `"variant"`. Every piece is drawn in all three; captions and transitions belong to one look, and
the check refuses those of another. Filters go with any.

| Look | What carries it | For |
|---|---|---|
| `parchment` (default) | Ink on an old sheet, star charts, pictures in ovals. | Herbs, recipes, stories, books |
| `castle` | A blue night, candles in the air, windows full of light, gold letters. | Books, fairy tales, evening advice |
| `gazette` | An old paper with framed photographs that move and keep their colours. | News, stories, travel, the city |

## Rules

- **Never name or draw anybody's story**: no wizards from books, no crests of a school, no lettering of a film. Parchment, stars and candles belong to everyone.
- **The magic is in the turn of the thought**: a light goes up when something becomes clear. Without such a turn the theme stays quiet.
- **In `parchment` the ink writes**, nothing flies. In `castle` gold is for the main words and everything else is pale. In `gazette` the photographs stay in colour.
- **Old letters are read slowly**: few words, half a second more than elsewhere, and never a long text in them.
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

`old_page` for the looks `parchment` and `gazette`, `castle_night` or `candle_room` for `castle`; `ink`, `candle-light` or `headline` as captions. `ink_spreads`, `candles_lit` and `paper_spins` open a new part, `quill_line` and `next_page` serve every day.

## Making something new

The moments are drawn once in `library/_shared/calm/`, and every look sets them in its own hand (fonts, plates, the way a picture is held)
in this theme's `kit.js`; what only one look has is drawn in the piece's own file with `make`, a drawing for each look.
