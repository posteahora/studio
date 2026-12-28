# Gloss: how to edit with it

Expensive and calm: a deep field with a thin line of gold, the cover of a fashion magazine, cards of smoked glass.

## Three looks

Choose one for the whole video with `"variant"`. Every piece is drawn in all three; captions and transitions belong to one look, and
the check refuses those of another. Filters go with any.

| Look | What carries it | For |
|---|---|---|
| `atelier` (default) | A deep field, one thin line of gold, tall fine letters, the speaker before a sheet of gold. | Beauty, jewellery, lawyers, premium services |
| `issue` | The cover of a fashion magazine: a bright plain field, huge capitals behind the head, strips of black and white. | Fashion, launches, lists, personal brands |
| `vitrine` | Cards of smoked glass with wide round corners over soft light. | Products, apps, interiors, consultants |

## Rules

- **Little on a screen, and all of it good.** One picture, one line of words, one accent; the rest is a clean field filled to the edges.
- **Gold is a line or a word**, not a ground for everything. A whole sheet of gold comes once in a video.
- **In `issue` capitals are huge and few.** Two words behind the head are the cover; a sentence there is a mistake.
- **In `vitrine` glass lies over something**: the speaker, a picture, soft light. On an empty ground it is a grey card.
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

`evening_salon` for the look `atelier`, `fitting_light` for `issue`, `window_of_shop` for `vitrine`; `thin-gold`, `cover-strips` or `smoked-glass` as captions. `sheet_of_gold`, `issue_opened` and `ribbed_glass` open a new part, `gold_line` and `next_spread` serve every day; `velvet_wall` holds the main thought.

## Making something new

The moments are drawn once in `library/_shared/calm/`, and every look sets them in its own hand (fonts, plates, the way a picture is held)
in this theme's `kit.js`. What only one look has is drawn in the piece's own file with `make`, a drawing for each look.
