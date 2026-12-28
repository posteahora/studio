# Game: how to edit with it

The person is filmed, the world round them plays. A result becomes a reward, advice becomes a quest, a mistake becomes a
second try. The theme is loud, so it is used seldom: one thing on screen at a time, and plain speech between them.

## Five looks

Choose one for the whole video with `"variant"`. Every piece is drawn in all five; captions and transitions belong to one look,
and the check refuses those of another.

| Look | What carries it | For |
|---|---|---|
| `platformer` (default) | Blocks, coins, grass, a clear sky | Advice in steps, results, challenges |
| `quest` | Windows of dialogue, parchment, a map, a chest | Stories, questions, recipes, travel |
| `arcade` | Scores, records, a menu with a cursor, a tube screen | Figures, comparisons, technology |
| `mobile` | Thick glossy buttons, stars, ribbons | Apps, children, sweets, cheerful sales |
| `world` | Marks, a map and mission lines over the real picture | Places, property, cars, sport, serious topics |

## Rules

- **The person stays as filmed**, in live colours and natural light. The filters turn the room into a game, never the face;
  `all_pixels` and `old_tube` do touch the whole picture and are over in a moment.
- **The head is never cut.** In a smaller window the video gets smaller until the head and the shoulders fit, and nothing
  passes before the face.
- **The game explains the words.** A piece is chosen by what is said: a result is a score, a fear is an opponent, a risk is a
  heart that goes out, an answer is a dialogue. Without such a reason leave it out.
- **Words stay modest.** Two rows of captions at most; one word never takes more than three quarters of the width (the kit
  sees to it). Pixel letters are wide: one to three words in a title, and nothing long in Press Start 2P.
- **True figures only.** Columns, bars, tiles and coins are as long or as many as the figures say. A score, a rating or a
  number of clients is the speaker's own; never add points that nobody named.
- **A filter adds no things.** What stands on the picture is an overlay or a scene of its own.
- **Real pictures in the scenes.** `images` in the catalog says how many of the user's own a piece needs.
- **Neighbouring moments never share a layout**, and the same piece never comes twice in one video.
- **Colours come from the set of the video.** Grass, earth and the second signal colour are worked out from it, so never
  write a colour into a storyboard.

## Making something new

Draw with `kit.js` (the brush, the clock, the inks) and `parts.js` (the furniture of the looks: windows, buttons, blocks); in
3D with `solid.js`. A drawing answers all five looks, either with `is(platformer, quest, arcade, mobile, world)` for what differs or with a
function for each look. Use no logo, character, letter or picture of an existing game: a kind of game is a mood, not a brand.
