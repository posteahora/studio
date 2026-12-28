# Newsprint: how to edit with it

Fresh from the press: a front page on salmon paper, a poster of printed dots, cuttings with a marker and a pen.

## Three looks

Choose one for the whole video with `"variant"`. Every piece is drawn in all three; captions and transitions belong to one look, and
the check refuses those of another. Filters go with any.

| Look | What carries it | For |
|---|---|---|
| `front` (default) | Salmon paper, a heading between rules, a large picture and columns. | News, business, finance, reviews |
| `dots` | Two inks and large dots of a print, tall narrow letters. | Events, music, sport, launches |
| `cuttings` | Cut articles on a desk, a marker over the word that matters, circles and notes by pen. | Study, advice, history, analysis |

## Rules

- **A heading says the news**, in five words or fewer, and the picture proves it. Never write a headline the speaker does not say.
- **In `front` rules and columns keep order**, one ink only. In `dots` the dots stand below or beside, never behind small words.
- **In `cuttings` the marker marks one thing**, the pen circles one thing, and not both on the same word.
- **Never show another paper's name or page.** The columns are the user's own words or plain lines.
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

`reading_room` for the looks `front` and `cuttings`, `late_edition` for `dots`; `first-page`, `dotted-plate` or `marked-word` as captions. `page_turned`, `dots_swell` and `marker_over` open a new part, `column_rule` and `pen_line` serve every day; `photo_alive` holds the main thought.

## Making something new

The moments are drawn once in `library/_shared/calm/`, and every look sets them in its own hand (fonts, plates, the way a picture is held)
in this theme's `kit.js`; paper, tape and prints come from `library/_shared/calm/craft.js`. What only one look has is drawn in the piece's
own file with `make`, a drawing for each look.
