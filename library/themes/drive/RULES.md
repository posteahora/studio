# Drive: how to edit with it

The calm screens of a new car: a light map with white cards, a dark cabin where a line of light opens the picture, a showroom.

## Three looks

Choose one for the whole video with `"variant"`. Every piece is drawn in all three; captions and transitions belong to one look, and
the check refuses those of another. Filters go with any.

| Look | What carries it | For |
|---|---|---|
| `panel` (default) | A light map with its streets and one route, white cards, thin figures. | Productivity, finance, services, teaching |
| `nightlight` | Almost black: a line of light opens a live picture, the thinnest letters. | Technology, business, the city |
| `showroom` | The picture in the whole frame, a short title, facts in a row. | Goods, property, cars, travel |

## Rules

- **Never draw the car.** The theme is about calm and precision; a car, a wheel or a badge appears only when the user's own pictures show one.
- **Figures are thin and large, words are small.** One figure on a screen, and what it counts beside it.
- **The bright colour is a signal**: the route, the best row, the switch that is on. The rest is grey, white or dark.
- **In `nightlight` light has a reason**: the line opens a picture or carries the voice. Never two lines at once.
- **In `showroom` the picture fills the frame**, a title over it, two or three facts in a row below.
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

`light_cabin` for the looks `panel` and `showroom`, `night_cabin` for `nightlight`; `white-card`, `beam` or `open-title` as captions. `light_opens` or `white_cards` opens a new part, `lane_line`, `night_line` serve every day.

## Making something new

The moments are drawn once in `library/_shared/calm/`, and every look sets them in its own hand (fonts, plates, the way a picture is held)
in this theme's `kit.js`; what only one look has is drawn in the piece's own file with `make`, a drawing for each look.
