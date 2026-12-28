# PosteAhora Studio

Make short vertical videos with your AI agent, and review them in a web app on your own computer. Your agent writes a
storyboard and sends you a link; you watch the live preview, leave notes, and approve; the video is made for you. Then
download it, or publish it to 15 social networks with [PosteAhora](https://posteahora.com).

<p>
<img src="docs/readme/themes/nordic.jpg" width="130" alt="nordic">
<img src="docs/readme/themes/collage.jpg" width="130" alt="collage">
<img src="docs/readme/themes/comic.jpg" width="130" alt="comic">
<img src="docs/readme/themes/newsprint.jpg" width="130" alt="newsprint">
<img src="docs/readme/themes/chalkboard.jpg" width="130" alt="chalkboard">
<img src="docs/readme/themes/futuristic.jpg" width="130" alt="futuristic">
</p>

PosteAhora Studio builds on an earlier open-source project released under the MIT License: the first version of the library
(themes, pieces, effects, transitions and sounds) and of the pipeline that makes the video came from it, and its copyright
notice is kept in [LICENSE](LICENSE). This project adds its own web app design, publishing through PosteAhora, and shots
made from footage, voices and avatars of the services you connect.

## Install

It works with Claude Code and the Claude app, ChatGPT Codex, Cursor, Gemini CLI, GitHub Copilot and other AI agents that
can run commands. Tell your agent:

```text
Set up PosteAhora Studio
```

If it does not know where to find it, add the address: `https://github.com/posteahora/studio`.

It downloads this folder, checks what is installed, sets everything up, starts it, connects itself, and tells you when
to open `http://localhost:3000`. You do not type any commands. There is no account to create and nothing to sign in to:
it runs on your computer.

Already have the folder? Open it in your agent and say `set me up`.

**Lite install** (about 1 GB instead of about 2.5 GB), for videos from a topic or script in the built-in voice. It
leaves out the tools for editing your own clips or using your own voice recording; a
normal setup adds them later:

```text
Set up PosteAhora Studio, the lite version
```

As a Claude Code plugin: `/plugin marketplace add posteahora/studio`, then
`/plugin install posteahora-studio@posteahora-studio`, then say `set up PosteAhora Studio`.

**Requirements**

| Tool | Version | Used for |
| --- | --- | --- |
| [Node.js](https://nodejs.org) | 22 or newer | Everything here |
| [FFmpeg](https://ffmpeg.org) | any recent | Cutting, combining and checking videos |
| [uv](https://docs.astral.sh/uv/) | any recent | The Python environments for the local voice and transcription |

Setup checks for all three and says exactly how to install what is missing. To install them yourself, see
[Windows, macOS and Linux](docs/GUIDE.md#windows-macos-and-linux) in the guide.

**Optional**

| Tool | Used for | Install |
| --- | --- | --- |
| [yt-dlp](https://github.com/yt-dlp/yt-dlp) | Downloading a reference video from a public link, for "reverse engineer this reel" and "copy this style". Not needed when you drop the video file into the chat, which always works. Links that need a sign-in (most Instagram and TikTok links) fail even with it: save the video and drop the file instead. | macOS `brew install yt-dlp`, Windows `winget install yt-dlp.yt-dlp`, Linux `uv tool install yt-dlp` |

Setup tells you if it is missing and carries on without it.

> [!TIP]
> **That is all you need. You do not set up Supabase, Redis or Docker, and you do not create any account or key.**
> On your own computer the database, the file storage and the job queue are built in: your videos and settings are
> kept in the `.data/` folder here. Supabase and Redis are only for hosting the studio for other people: see
> [Host it or make it your own](#host-it-or-make-it-your-own).

Without an AI agent, run these in the folder instead:

```text
npm run setup
npm start
```

`npm start` runs everything in one window: the studio and its MCP server. It prints the address to open, whether
Claude Code is ready to work from the studio, and the line that connects a chat agent.

### Work from the studio, not the chat

With [Claude Code](https://claude.com/claude-code) installed and signed in once (`claude auth login` in a terminal),
you leave notes in the studio and press **Fix with Claude Code**. The studio runs your own Claude Code on this
computer, on your own Claude plan, and shows each step on the video's page while it works. No key or token is kept in
the studio. That run gets the studio's tools only: no shell and no files. It cannot approve, delete or post anything.

For ChatGPT, Codex or another agent, the same dialog has **Copy for another agent**: paste the request into its chat.

## How to use it

1. Ask your agent for a video: "make a 30-second video about …", or give it a clip of yourself talking.
2. It writes a storyboard and sends you a link. Watch the live preview, leave notes on anything you want changed.
3. Press **Send notes to Claude**, then **Fix with Claude Code**, and watch it work on the page.
4. Press **Approve and make the video**. Only you can; your agent cannot approve for you.
5. Watch the video on the same page, leave notes, and fix them the same way: only the parts you asked about change.

Give your agent a file's path, or drag the video into the chat, when a prompt needs one.

| To | Say |
| --- | --- |
| Write a script | `write a 30-second script about Claude Code` |
| Make a video | `make a faceless video on this topic: Claude Code` |
| Narrate it yourself | `add my voiceover to this video: ~/Downloads/voiceover.m4a` |
| Edit a video | `edit this video: ~/Downloads/take1.mov` |
| Edit a video in a style you like | `edit this video in the style of ~/Downloads/reel.mp4` (or paste a public reel link) |
| Add an effect | `add the spatial windows effect behind me` |
| Pick a whole look | `make it in the neon-coast theme` |
| Plan a week of posts and carousels | `plan my week` or `create a carousel style from these screenshots` |
| Open the web app | `open my studio` |
| Post to social media | `post this video to Instagram and TikTok` (through [PosteAhora](https://posteahora.com), a paid service of its own) |
| Use real footage or an avatar | `add two Higgsfield shots to this video` (connect the service once on the **Connections** page) |

> [!IMPORTANT]
> **Your videos live in the web app: http://localhost:3000**
>
> Open it in your web browser (Chrome, Safari or any other). It shows every video you have made, the storyboards
> waiting for your approval and the full library. If the page does not load, say **"open my studio"** and
> your agent starts it again and gives you the link.

After the video is made, you can still change it. Pause anywhere and type what you want changed.

Press **Add screenshot** and your agent can "see" the moment you paused on. No more copy pasting screenshots into your
terminal or agent :)

Press **Fix now** on a note and keep reviewing while your agent works on it.

This all runs on your own computer, using any AI agent and only its tokens. There are no expensive "credits".

Your own themes, music, your name and handle and your voice settings are under **Library** and **Connect and
settings**; your week of posts and carousels is under **Brand and posts**.

Security is checked every week, and every check is listed in [docs/SECURITY-LOG.md](docs/SECURITY-LOG.md).

The full guide, with more prompts, is [docs/GUIDE.md](docs/GUIDE.md). The storyboard reference your agent works from is
[docs/REFERENCE.md](docs/REFERENCE.md); the playbooks it follows are in [skills/](skills/).

## What's included

**Themes**

| Preview | Theme | Look |
| --- | --- | --- |
| <img src="docs/readme/themes/modern.jpg" width="110" alt="modern"> | `modern` | Leaning plates and a slanted cut across the picture, one very bold condensed face. 12 colour sets, or your own colours. |
| <img src="docs/readme/themes/game.jpg" width="110" alt="game"> | `game` | A video as a game, in five looks: platformer, quest, arcade, mobile game, open world. The person stays as filmed and the world round them plays. 24 text scenes, 34 overlays, 24 charts, 13 scenes in 3D, 20 scenes with your video, 24 transitions, 12 filters, 15 caption styles, 12 colour sets. |
| <img src="docs/readme/themes/inked.jpg" width="110" alt="inked"> | `inked` | Comic: the shot itself becomes the drawing. Three looks: the cover of an issue, a graphic novel, or a filmed person in a drawn world. 24 text scenes, 37 overlays, 23 charts, 11 scenes in 3D, 19 scenes with your video, 18 transitions, 12 filters, 15 caption styles, 12 colour sets. |
| <img src="docs/readme/themes/manga.jpg" width="110" alt="manga"> | `manga` | Manga: a black and white page of ink, dots and lines of speed, and the person in colour. 24 text scenes, 37 overlays, 23 charts, 11 scenes in 3D, 19 scenes with your video, 12 transitions, 10 filters, 10 caption styles, 12 colour sets. |
| <img src="docs/readme/themes/magazine.jpg" width="110" alt="magazine"> | `magazine` | A page of a quiet magazine: an upright serif and its italic, pictures down to the edge, one dash of colour. For food, travel, beauty, books. 24 text scenes, 35 overlays, 23 charts, 7 scenes in 3D, 17 scenes with your video, 12 transitions, 12 filters, 12 caption styles, 12 colour sets. |
| <img src="docs/readme/themes/notes.jpg" width="110" alt="notes"> | `notes` | A sheet of squared paper: a pen that circles and underlines, a marker, pictures held with tape. For teaching, languages, psychology. 24 text scenes, 35 overlays, 23 charts, 7 scenes in 3D, 17 scenes with your video, 12 transitions, 12 filters, 12 caption styles, 12 colour sets. |
| <img src="docs/readme/themes/report.jpg" width="110" alt="report"> | `report` | A clear statement: figures in a typewriter face, rules, a dark card with a warm dash. For personal finance, business, property. 24 text scenes, 35 overlays, 23 charts, 7 scenes in 3D, 17 scenes with your video, 12 transitions, 12 filters, 12 caption styles, 12 colour sets. |
| <img src="docs/readme/themes/planner.jpg" width="110" alt="planner"> | `planner` | Index cards with tabs in soft colours and boxes to tick. For productivity, habits, planning, family. 24 text scenes, 35 overlays, 23 charts, 7 scenes in 3D, 17 scenes with your video, 12 transitions, 12 filters, 12 caption styles, 12 colour sets. |
| <img src="docs/readme/themes/label.jpg" width="110" alt="label"> | `label` | The label on a good jar: a straight box, one thin line, narrow capitals and a sturdy serif. For recipes, coffee, handmade things. 24 text scenes, 35 overlays, 23 charts, 7 scenes in 3D, 17 scenes with your video, 12 transitions, 12 filters, 12 caption styles, 12 colour sets. |
| <img src="docs/readme/themes/cover.jpg" width="110" alt="cover"> | `cover` | A quiet field, thin letters and one circle on a screen. For psychology, coaching, meditation, books. 24 text scenes, 35 overlays, 23 charts, 7 scenes in 3D, 17 scenes with your video, 12 transitions, 12 filters, 12 caption styles, 12 colour sets. |
| <img src="docs/readme/themes/signs.jpg" width="110" alt="signs"> | `signs` | The picture goes to every edge and one sign lies on it, with an arrow where to go. For step by step advice, careers, travel. 24 text scenes, 35 overlays, 23 charts, 7 scenes in 3D, 17 scenes with your video, 12 transitions, 12 filters, 12 caption styles, 12 colour sets. |
| <img src="docs/readme/themes/drive.jpg" width="110" alt="drive"> | `drive` | The calm screens of a car, in three looks: a map with white cards, a line of light in the dark, a showroom. For services, finance, technology, property. 24 text scenes, 35 overlays, 23 charts, 7 scenes in 3D, 17 scenes with your video, 18 transitions, 12 filters, 15 caption styles, 12 colour sets. |
| <img src="docs/readme/themes/pocket.jpg" width="110" alt="pocket"> | `pocket` | The screens of a phone, in three looks: frosted glass, a locked screen with notices, lists and bubbles. For apps, habits, psychology, travel. 24 text scenes, 35 overlays, 23 charts, 7 scenes in 3D, 17 scenes with your video, 18 transitions, 13 filters, 15 caption styles, 12 colour sets. |
| <img src="docs/readme/themes/spell.jpg" width="110" alt="spell"> | `spell` | A school of magic, in three looks: old parchment, a castle at night, a living newspaper. For books, stories, herbs, crafts, travel. 24 text scenes, 35 overlays, 23 charts, 7 scenes in 3D, 17 scenes with your video, 18 transitions, 12 filters, 15 caption styles, 12 colour sets. |
| <img src="docs/readme/themes/winter.jpg" width="110" alt="winter"> | `winter` | Christmas and the weeks round it, in three looks: knitted, an evening by the tree, a town cut from paper. For gifts, recipes, shops, families. 24 text scenes, 35 overlays, 23 charts, 7 scenes in 3D, 17 scenes with your video, 18 transitions, 12 filters, 15 caption styles, 12 colour sets. |
| <img src="docs/readme/themes/nordic.jpg" width="110" alt="nordic"> | `nordic` | Quiet and light, thin letters, two looks: one hairline that does everything, or the video as a window on a white wall whose edge the words cross. Frosted glass as a filter. 21 text scenes, 23 overlays, 23 charts, 22 scenes in 3D, 37 scenes with your video, 24 transitions, 18 filters, 12 caption styles, 12 colour sets. |
| <img src="docs/readme/themes/posteahora-launch.jpg" width="110" alt="posteahora-launch"> | `posteahora-launch` | One theme in four looks: speech bubbles, a bolt, a large interface, cut paper. Scenes that show a video being made from a chat with an AI app, 16 caption styles, 11 colour sets, or your own colours. |
| <img src="docs/readme/themes/tech.jpg" width="110" alt="tech"> | `tech` | Rounded, glowing editorial style: frosted dark glass cards with large radii, a soft accent glow that fades in, big tabular numerals with a small dim unit, tracked mono labels, and springy eased motion that settles. Colours and fonts live in this file. |
| <img src="docs/readme/themes/collage.jpg" width="110" alt="collage"> | `collage` | Hand-made magazine collage: ransom-note letters on torn paper tiles, tape, hand-drawn arrows and circles, cream, kraft and ink with tomato, sun, sky and pink. Snappy overshoot on a stepped 12 fps clock. 44 text pieces, 20 overlays, 12 charts, 4 paper 3D scenes, 12 lottie marks, 10 transitions and 15 picture effects (incl. text behind the head). |
| <img src="docs/readme/themes/newsprint.jpg" width="110" alt="newsprint"> | `newsprint` | Paper look, faceless or on footage: warm paper with grain, one signal red, a mono header strip and a grotesk headline with a red italic-serif key word, springy white cards (phones, receipts, calendars, polls), rubber stamps and red marker circles. 19 text pieces, 34 overlays, 14 transitions and 26 picture effects. |
| <img src="docs/readme/themes/phosphor.jpg" width="110" alt="phosphor"> | `phosphor` | Night terminal look, faceless or on footage: near-black ground with a dot grid and scanlines, one acid-lime accent, typed headlines with a block cursor, outline line art, mono readouts, flicker-in and CRT exits. 19 text pieces, 34 overlays, 14 transitions and 26 picture effects. |
| <img src="docs/readme/themes/neon-coast.jpg" width="110" alt="neon-coast"> | `neon-coast` | Neon coast at dusk: tilted panels with cut corners, layered sunset lettering, palms and neon script. |
| <img src="docs/readme/themes/editorial.jpg" width="110" alt="editorial"> | `editorial` (default) | Merlot and cream talking-head reel look: loud grotesk stacks, one huge serif word behind the head, an italic payoff with a single gold word, tight merlot caption boxes. |
| <img src="docs/readme/themes/glass.jpg" width="110" alt="glass"> | `glass` | Frosted glass for fast, professional edits: milky or smoked glass cards with big rounded corners. |
| <img src="docs/readme/themes/fashion.jpg" width="110" alt="fashion"> | `fashion` | Fashion film: the footage carries everything, one short white word at a time. |
| <img src="docs/readme/themes/futuristic.jpg" width="110" alt="futuristic"> | `futuristic` | Sci-fi interface: thin glowing line-work, notched frames, corner brackets, mono readouts in cyan. |
| <img src="docs/readme/themes/comic.jpg" width="110" alt="comic"> | `comic` | Print comic: flat primary colours, halftone dots, thick ink, bursts and speech balloons. |
| <img src="docs/readme/themes/lifestyle.jpg" width="110" alt="lifestyle"> | `lifestyle` | Bright and airy: mint-cream paper, warm ink, one fresh green, handwriting accents. |
| <img src="docs/readme/themes/historical.jpg" width="110" alt="historical"> | `historical` | Archive documentary: black-and-white photographs on torn paper, maps and timelines, old-film wear. |
| <img src="docs/readme/themes/grunge.jpg" width="110" alt="grunge"> | `grunge` | Photocopied street poster: soot black and bone paper, torn edges, tape, stamps, marker scribbles. |
| <img src="docs/readme/themes/horror.jpg" width="110" alt="horror"> | `horror` | Horror title sequence: near-black slate, bone-white condensed capitals, grain and flicker. |
| <img src="docs/readme/themes/lines-of-light.jpg" width="110" alt="lines-of-light"> | `lines-of-light` | Thin neon lines on near-black and deep teal haze, each with a red and blue echo. |
| <img src="docs/readme/themes/psychedelic.jpg" width="110" alt="psychedelic"> | `psychedelic` | UV blacklight poster: AI-painted space sky and mushroom forest, dark navy letters with a neon cyan rim and magenta glow. |
| <img src="docs/readme/themes/chalkboard.jpg" width="110" alt="chalkboard"> | `chalkboard` | Classroom blackboard: green slate, handwritten white chalk with yellow for emphasis, taped printouts marked up in chalk. |

`blank` is a plain starting point for a theme of your own: press **New theme** on the **Library** page, or ask your
agent ("make me a theme from minimal with my colours and the Sora font").

**Effects**

| Preview | Effect | What it does |
| --- | --- | --- |
| <img src="docs/readme/effects/feed.jpg" width="110" alt="feed"> | `feed` | You are swiped away like a reel in a feed and come back as the one that took off. Works in every theme. |
| <img src="docs/readme/effects/reel-cascade.jpg" width="110" alt="reel-cascade"> | `reel-cascade` | Reels fly past the camera while your shot turns between them. Works in every theme. |
| <img src="docs/readme/effects/script-boards.jpg" width="110" alt="script-boards"> | `script-boards` | Your shot becomes frame 1 of a drawn plan, ticked off frame by frame. Works in every theme. |
| <img src="docs/readme/effects/raw-to-edit.jpg" width="110" alt="raw-to-edit"> | `raw-to-edit` | One shot in two halves, as it was filmed and edited; the edge slides across. Works in every theme. |
| <img src="docs/readme/effects/three-formats.jpg" width="110" alt="three-formats"> | `three-formats` | The frame changes shape round you: upright, square, wide. Works in every theme. |
| <img src="docs/readme/effects/many-from-one.jpg" width="110" alt="many-from-one"> | `many-from-one` | The camera pulls back: you are one of sixteen videos, each titled its own way. Works in every theme. |
| <img src="docs/readme/effects/word-cut.jpg" width="110" alt="word-cut"> | `word-cut` | One word on a wall of colour behind you; a cut runs across and the halves fall apart. Works in every theme. |
| <img src="docs/readme/effects/magazine-cover.jpg" width="110" alt="magazine-cover"> | `magazine-cover` | Your shot is suddenly the cover of a magazine. Works in every theme. |
| <img src="docs/readme/effects/many-screens.jpg" width="110" alt="many-screens"> | `many-screens` | A wall of phones that all show you, and a number that counts up. Works in every theme. |
| <img src="docs/readme/effects/freeze-name.jpg" width="110" alt="freeze-name"> | `freeze-name` | The picture stops, you are cut out of it, and your name lands. Works in every theme. |
| <img src="docs/readme/effects/two-voices.jpg" width="110" alt="two-voices"> | `two-voices` | The frame splits: the objection above, your answer below. Works in every theme. |
| <img src="docs/readme/effects/comment-word.jpg" width="110" alt="comment-word"> | `comment-word` | The ending: write a word and get all of these. Works in every theme. |
| <img src="docs/readme/effects/spatial-windows.jpg" width="110" alt="spatial-windows"> | `spatial-windows` | Frosted glass windows float in the air around you, some behind you, with live stats and charts. Works in every theme. |
| <img src="docs/readme/effects/composer.jpg" width="110" alt="composer"> | `composer` | Claude app: your clip attached, the slash command typed on the keyboard with autocomplete. |
| <img src="docs/readme/effects/chat.jpg" width="110" alt="chat"> | `chat` | Claude app: your command as a pill, the spinning spark and "Editing with…", then the reply. |
| <img src="docs/readme/effects/greeting.jpg" width="110" alt="greeting"> | `greeting` | Claude app: a new chat where a short message is typed key by key and sent. |
| <img src="docs/readme/effects/prompt.jpg" width="110" alt="prompt"> | `prompt` | Claude app: the composer as a floating card, the prompt typing letter by letter. |
| <img src="docs/readme/effects/worklog.jpg" width="110" alt="worklog"> | `worklog` | Claude at work: a dark card listing the steps of the job, each one lighting up as it finishes. |
| <img src="docs/readme/effects/style-scan.jpg" width="110" alt="style-scan"> | `style-scan` | Claude learning a style: reel covers stream into the spinning spark. |
| <img src="docs/readme/effects/terminal.jpg" width="110" alt="terminal"> | `terminal` | Claude Code in a terminal window: `claude` is typed and the request goes in. |
| <img src="docs/readme/effects/edit-hook.jpg" width="110" alt="edit-hook"> | `edit-hook` | Opening hook: an "editing your video…" status pill above your head, then the title slams in. |
| <img src="docs/readme/effects/agent-rain.jpg" width="110" alt="agent-rain"> | `agent-rain` | Little Claude agents tumble down over the picture. |
| <img src="docs/readme/effects/stamp.jpg" width="110" alt="stamp"> | `stamp` | A small "Edited by Claude" pill on a full-screen result. |
| <img src="docs/readme/effects/endcard.jpg" width="110" alt="endcard"> | `endcard` | Claude answers the comment keyword and a card of results resolves from pixels. |
| <img src="docs/readme/effects/comment-dm.jpg" width="110" alt="comment-dm"> | `comment-dm` | Instagram: a viewer comments your keyword, then your auto-DM arrives. |
| <img src="docs/readme/effects/dm-send.jpg" width="110" alt="dm-send"> | `dm-send` | Instagram: a message thread where your outgoing messages pop in one after another. |
| <img src="docs/readme/effects/feed-scroll.jpg" width="110" alt="feed-scroll"> | `feed-scroll` | Instagram: a phone card swipes up through your reels, each with its view count. |
| <img src="docs/readme/effects/insights-zoom.jpg" width="110" alt="insights-zoom"> | `insights-zoom` | Instagram: a reel-insights card with numbers counting up and a highlighted stat. |
| <img src="docs/readme/effects/platform-orbit.jpg" width="110" alt="platform-orbit"> | `platform-orbit` | Nine platform badges spin in a tilted ring around your head. |
| <img src="docs/readme/effects/strike-checklist.jpg" width="110" alt="strike-checklist"> | `strike-checklist` | Big uppercase items above your head, each crossed out in red on its cue. |
| <img src="docs/readme/effects/app-strike.jpg" width="110" alt="app-strike"> | `app-strike` | Editing-app tiles pop in and get red crosses. |
| <img src="docs/readme/effects/screen-scroll.jpg" width="110" alt="screen-scroll"> | `screen-scroll` | A browser window scrolls down a tall screenshot with a cursor, like a screen recording. |
| <img src="docs/readme/effects/proof-deck.jpg" width="110" alt="proof-deck"> | `proof-deck` | Stills from the finished edit are dealt like tilted cards behind you. |
| <img src="docs/readme/effects/edit-looks.jpg" width="110" alt="edit looks"> | `myth_marker`, `poll_glass` and 28 more | Thirty designed edit effects: a huge word behind your head and a card, chart or panel under your face (a myth slashed, a poll, a streak grid, a split-flap countdown, a podcast player, a chalk cheat sheet), every piece entering with overshoot. Ask for one by name with `/make-video`, like the other edit effects ("put the poll look at 4 seconds"). |
| <img src="docs/readme/effects/backdrop.jpg" width="110" alt="backdrop"> | `backdrop` | An accent-colour background with soft top-light and a drifting grid. |

**Everything else**

| | |
| --- | --- |
| **Light and filters** | cop_lights, cel_shade, color_grade, light_neon, light_golden_hour, halation |
| **Captions** | slam-word, panel-pop, heavy, one-word, letter-stagger, top-line |
| **Text** | headline-slam, marquee-wall, quote-card, countdown, end-card |
| **3D** | coin-spin, cash-rain, palm-horizon, sunset-drive, phone, clients-globe |
| **Charts** | bar-chart, donut, big-number, ranking, funnel, line-chart |
| **Transitions** | page_turn, ink_swipe, zoom_through, swing_doors, tile_flip |
| **Sounds** | 29 sound effects, all synthesized |
| **Pipeline** | Cut, find your face, plan, render, check. Local voice and transcription, so the default path costs nothing. |
| **Your style** | Your colours, fonts and captions, remembered for every next video. |
| **Automate a platform** | automate-instagram, automate-youtube, automate-linkedin, automate-facebook, automate-twitter: say "automate my Instagram" and be walked through it step by step |
| **Writing and posting** | content-coach, brand-brief, post-writer, post-grader, viral-hooks, repurpose, post-scheduler, personal-brand-os |

Browse it all playing live on the **Library** page of the web app.

## Host it or make it your own

For developers. Nobody needs this section to make videos.

The same code runs two ways:

| | On your own computer | As a service for other people |
| --- | --- | --- |
| Started with | `npm start` | `npm run dev` on your computer; your own hosting in production |
| Who uses it | One person, no sign-in | Many people, each with an account |
| Database, files and sign-in | Built in, kept in `.data/` | [Supabase](https://supabase.com): Postgres, storage and accounts |
| Job queue | Built in | Redis |
| Making the video | In the same process | Render workers in containers |
| You install | Node, FFmpeg, uv | The same, plus Docker and the Supabase CLI |

**Try the service on your computer.** With Docker running and the [Supabase CLI](https://supabase.com/docs/guides/cli)
installed:

```text
npm run setup -- --stack
npm run dev
```

You do not create a Supabase project or fill in any keys for this. Setup starts a Supabase of your own in Docker and
writes the `.env` file itself; `npm run dev` starts Redis. Then open `http://localhost:3000` and create an account.

**Put it in production.** You bring a Supabase project, a Redis, and somewhere to run four small Node services (the
web app, the API, the server agents connect to and the live preview) and the render workers, which come as a Docker
image. [docs/DEPLOYING.md](docs/DEPLOYING.md) is the step-by-step: the database, sign-in for people and for their
agents, every setting, the worker's sandbox, and how to check it all works.

**Ship it under your own name.** The code is MIT-licensed. The web app's name, colours and fonts, what agents are told
the product is, the themes every user gets and the playbooks are a few files each:
[the same guide lists them](docs/DEPLOYING.md#making-it-your-own). Billing, plans and an admin screen are not built
in.

How the code is organised, the rules it follows and how to test it are in [CONTRIBUTING.md](CONTRIBUTING.md). Agents
working on the code read [AGENTS.md](AGENTS.md).

## License

MIT, see [LICENSE](LICENSE). What it uses from other projects is listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
Fonts, models and other third-party files keep their own licences. The licence covers the code, not the videos you make
with it, and it gives no rights in media you bring yourself.
