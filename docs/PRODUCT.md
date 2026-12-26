# Product

What PosteAhora Studio is, who it is for, what it promises and what it does not do. Read it before planning a feature or
writing words a user will see.

Written on 2026-12-26 from this repository and the text of [posteahora.com/studio](https://posteahora.com/studio). How each
feature behaves is in [GUIDE.md](GUIDE.md); when the code and this file disagree, the code is right.

## In one paragraph

PosteAhora Studio makes and edits short vertical videos (1080x1920), carousels and posts with the user's own AI agent, on
the user's own computer. The user asks in their agent's chat. The agent writes a storyboard and sends a link; the user
watches a live preview in a web app, leaves notes and approves; the video is then made. It is free and open source (MIT).

**What we aim for:** a first cut good enough to need at most 2 rounds of notes.

## Who it is for

**Main user (owner, 2026-12-26): people who make short videos and are not developers.** Setup is one phrase to their agent;
they never type a command. When interests conflict, they win.

Also: **developers** who want to host it for others or ship it under their own name ([DEPLOYING.md](DEPLOYING.md)).

**What it is for, for now (owner, 2026-12-26):** a free tool that introduces people to [PosteAhora](https://posteahora.com),
where they schedule what they made. Making a video never needs a PosteAhora account.

## What it does

| Area | What the user gets |
|---|---|
| Talking videos | Their own take: pauses and ums cut, captions, graphics and effects on their words |
| Videos from a topic or script | A script, a voice and a visual for every line, no camera needed |
| Review | A live storyboard, notes on any moment, approval, and fixes to only the parts asked about |
| Library | Themes, pieces, effects, transitions, captions and sounds, playing live; themes of their own |
| A style from a reference | The colours, type and pace of a reel they like. Never its graphics, footage or words |
| Brand and posts | A brand brief, a week of posts, carousels, writing skills |
| Publishing | Through [PosteAhora](https://posteahora.com), a separate paid service |
| Connected services | Footage, voices and avatars from services the user connects, on their own credits |

**Agents:** Claude Code, the Claude app, Codex, Cursor, Gemini CLI, GitHub Copilot and others that can run commands. A chat in
a browser cannot install it.

**Voices:** the built-in voice speaks English, Spanish and Brazilian Portuguese. Others: ElevenLabs with the user's own key, or
their own recording.

**The web app** is in Spanish, Brazilian Portuguese and English. It opens in the browser's language (English for
any other), and the button at the foot of the menu changes it. Requests handed to an agent ask it to write in the same language. Still in English: the storyboard checker's messages,
and the names and descriptions of what is in the library.

## Two ways to run it

On one computer (`npm start`: one person, no account, nothing to sign in to) or as a service for many (`npm run dev`, or
your own hosting). Both run the same code: a table of the differences is in [DEPLOYING.md](DEPLOYING.md).

## What it does not do

- No billing, plans, admin screen or emails of its own.
- No music: users add tracks they have the right to use.
- No posting by itself. Publishing needs PosteAhora and the user's yes to that exact post.
- It does not include the AI agent, which has its own price or plan.

## Promises the code keeps

- **Only the person approves.** An agent, an API key or an OAuth client cannot approve a storyboard.
- **Nothing is rendered until the storyboard is approved.** Scene pictures and the live preview need no approval.
- **Files stay on the user's computer** when it runs there. A video leaves it when the user asks to publish it.
- **Paid services spend the user's credits only after a yes** that names the cost.
- **Every video is checked** before the user sees it: text off the face, clear of the apps' buttons, steady loudness, no
  frozen or black frames.
- **Old versions are kept**, and a finished video stays as it is until the user reopens it.

## Words

- **Storyboard**: the plan the user approves. **Scene** or **section**: a part of it. **Note**: what the user wants changed.
- **Theme**: a whole look. **Piece**: one graphic in it. **Private theme**: a user's own.
- **PosteAhora Studio** or "the studio" is this product. **PosteAhora** is the scheduler. In code the packages and tools keep
  the name `contentskills`, from the open-source project this one is built on (MIT, see `LICENSE`).
