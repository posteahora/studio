# Comic: how to edit with it

The shot itself becomes the drawing. The camera's picture, the user's photos and the speaker go into ink lines and flat
colours, words come in balloons, boxes and thick letters. What is drawn is a story; what is filmed is the proof. So the
picture goes over into the drawing for a reason in the words and comes back.

## Three looks

Choose one for the whole video with `"variant"`. Every piece is drawn in all three; captions and transitions belong to one
look, and the check refuses those of another.

| Look | What carries it | For |
|---|---|---|
| `cover` (default) | Letters cut out of blocks, rays, bursts, large dots | Launches, sales, results, loud topics |
| `novel` | A page of panels on cream paper, balloons, the narrator's boxes | Stories, personal brands, travel, property |
| `half` | The person stays filmed, the drawing walks into the shot | Any expert's blog, teaching, food |

## Rules

- **The person is drawn whole or not at all.** The face stays as filmed in every grade; `person_drawn`, `all_drawn` and
  the scenes of the group "The speaker drawn" are moments and come back to the live picture.
- **The head is never cut.** In a panel the video gets smaller until the head and the shoulders fit.
- **A photo is drawn by the theme.** Give the user's own photo as it is (`images`); the piece turns it into ink itself, and
  shows it filmed where the thing must be seen as it is: a product, a dish, a flat before and after.
- **One loud thing at a time.** A burst, a storm of rays and a sound word never stand together; after one of them comes plain
  speech. In `novel` the loud pieces are the exception, not the rule.
- **A balloon belongs to someone.** Its tail points at who speaks or thinks; what nobody says goes in a narrator's box.
- **Words stay modest.** Two rows of captions at most; one word never takes more than three quarters of the width.
- **True figures only.** Columns, balloons and houses are as large as the figures say.
- **A filter adds no things.** What stands on the picture is an overlay or a scene of its own.
- **Neighbouring moments never share a layout**, and the same piece never comes twice in one video.
- **Colours come from the set of the video**; never write a colour into a storyboard.

## Making something new

Draw with `kit.js` (the brush, the clock, the inks, `art` for a drawn picture, `hero` for the drawn speaker, panels, balloons
and letters); in 3D with `solid.js`. A drawing answers all three looks and the page of the theme Manga, with
`is(cover, novel, half, manga)` for what differs. Lines are thick and even, never thin and crooked. Use no character, emblem,
letter or panel of an existing comic: the way of drawing is a mood, not a brand.
