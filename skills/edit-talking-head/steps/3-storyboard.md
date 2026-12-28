# Step 3: write the storyboard

Read the project again first (`contentskills_get_project`) and pass its `revision` as `expectedRevision` when you save.
The fields are in `reference`, section "Footage projects": fetch that section once, now.

**One theme, one caption style.** If the project already names a `theme`, `variant`, `captions` or `style`, the
user chose them: keep every one. Otherwise choose the theme that fits the speaker (`contentskills_list_themes`). Find pieces
with `contentskills_list_library_items`. Where one marked `"status": "passed"` does the job, take it: it has been judged
on real clips. The hue that marks an important word is the same all the way through.

**Timing.** Take times from the words. A graphic lands on its word, not before it: a picture that arrives early gives
the line away. Its slot holds the entrance plus time to read it twice, about 1.2 s at the least.

**Colours.** Where the theme has colour sets (`modern`), the user picks them in the web app, under the video's title. Leave
`palette` out: the ones they chose are kept. Set it only when they ask you for a colour.

**Captions.** List them with `contentskills_list_library_items` `{"slug": "<theme>", "category": "captions"}` and choose by
the picture first, then by the topic. When the theme lists styles of its own (`modern` has fourteen, `two-plates` first), take
one of those: they wear its shapes and the colours of the video. Otherwise use the shared ones (`"slug": "shared"`). Calm picture behind the words: the group Calm (`clean` is the safe one). A patterned
or bright top: an outline or a box, such as `card-marker`, `outline` or, for a serious topic, `business-bar`. Money, law,
health and news stay in Calm or Business; Loud is for the hook, Character only where its idea fits the subject. One style
for the body, at most one louder one for the hook (`captionTrack`). `"emphasis"` only on the words you marked in step 2. Hide or move
the captions (`captionTrack`) while a graphic says the same words: never the same line twice on screen.

**Camera.** A push in is `{"start", "end", "scale": 1.08 to 1.18, "ramp": 0.5}`: half a second in and half a second back out. When it ends on a jump cut, use
`"rampIn": 0.5, "rampOut": 0`. With only `rampIn` set, the way back takes 0.22 s and looks like a lurch.
On a jump cut with no other change, a hard punch (`"rampIn": 0`) makes the cut look meant. The pipeline adds motion
blur to eased zooms and layout moves by itself; do not add a blur effect for it.

**Layouts.** Move the clip to make room for something, and come back to full frame when it has been said. Keep the face
below y 288, and the whole head with the shoulders in every window: never crop a head, use an upright window (`"to": "window"`). A plain backdrop (`"#111111"`) reads better than a blurred copy of the face.

**Screens, overlays and other graphics.** Read `steps/3b-graphics.md` before you add any.

**Grade.** If the theme has grades for a whole video (`modern`: `grade_clean`, `grade_warm`, `grade_deep`; `posteahora-launch`: `grade_clean`, `grade_warm`, `grade_evening`; `nordic`: `grade_clean`, `quiet_room`, `linen`, `north_morning`; `game`: `grade_clean`, `day_level`, `night_level`; `inked`: `grade_clean`, `old_paper`; `manga`: `grade_clean`, `grey_world`; `magazine`: `grade_clean`, `paper_room`; `notes`: `grade_clean`, `daylight`; `report`: `grade_clean`, `calm_office`; `planner`: `grade_clean`, `light_room`; `label`: `grade_clean`, `warm_kitchen`; `cover`: `grade_clean`, `mist`; `signs`: `grade_clean`, `clear_day`; `drive`: `grade_clean`, `light_cabin`, `night_cabin`; `pocket`: `grade_clean`, `sunny_screen`; `spell`: `grade_clean`, `candle_room`, `castle_night`; `winter`: `grade_clean`, `frosty_day`, `by_the_tree`; `grit`: `grade_clean`, `bare_wall`, `basement`; `cutout`: `grade_clean`, `light_studio`; `press`: `grade_clean`, `reading_room`; `days`: `grade_clean`, `morning_home`, `warm_film`; `archive`: `grade_clean`, `documentary`, `old_study`; `signal`: `grade_clean`, `screen_glow`, `dark_desk`; `gloss`: `grade_clean`, `fitting_light`, `evening_salon`; `lesson`: `grade_clean`, `classroom`; `midnight`: `grade_clean`, `cold_house`, `table_lamp`), set one: `"footage": {"look": {"name": "grade_clean", "amount": 1}}`. It puts the light and the camera's colour right.

**Effects and transitions.** None by default. Choose a transition by the two pictures it joins (the groups in the theme's catalog), and hide the captions from its first frame. One is right when the words call for it (a flashback, a before and after),
in the theme's colours, and it is a move like any other. Sounds are placed by themselves.

**Sections.** Name the parts (`"sections"`: `id`, `title`, `start`, `end`, `job`), covering the clip with no gaps, so
the user can leave a note on one and only that one is made again.

**Ideas.** The user may know nothing about editing: they choose by tapping a picture, not by describing a move. So give
the sections that could go another way 1 to 3 `"ideas"` (fields in `reference`, "Ideas: ready choices for a section").
- Each is a real alternative with its own reason in the words, not the same graphic in another place. "Closer on you",
  "Big number" and "Just you" differ; three sizes of a word do not.
- `title` and `why` are plain words in the language the user speaks: what they will see and what it does for the viewer.
  No names of pieces, effects or layouts.
- Mark at most one as `suggested`, only where you would truly pick it over what is there. A moment that is right as it
  is needs no ideas, and the page says so.
- The rules above hold for each: off the face, inside the safe zone, every word said by the speaker.
- `colors` only when the piece can take them (its props say which), the one it is drawn in first.

Save with `contentskills_save_storyboard` (with the `plan`) and fix every problem it returns. When it asks for fewer
moves, cut the weakest; do not reword the reasons.

Next: `steps/4-look.md`.
