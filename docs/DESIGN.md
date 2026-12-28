# Design rules for the web app

Read this before writing or changing any screen in `packages/web`. It is about the web app only: how a *video* looks is in
[VIDEO-RULES.md](VIDEO-RULES.md) and in each theme's `RULES.md`.

The values live in the code. When this file and the code disagree on a value, the code is right and this file needs a fix.

## Rules

- **It has one look**, PosteAhora's app design. The components are in `packages/web/src/ui/`, built on Base UI
  (`@base-ui/react`): import them from `@/ui`, and add a new one there on a Base UI primitive rather than by hand.
  Their structure is in `src/ui/kit.css`; the tokens and the look are in `src/app/globals.css`.
- **Use the tokens** (`var(--cs-…)`) and the classes there (`cs-pill`, `cs-count`), never a literal colour in a component.
  Do not add a token without the owner's yes.
- **One main action on a screen.** It is the only ink (`filled`) or purple (`cs-create`) button there.
- **The web app holds no data logic.** It signs in with Supabase and calls the API through the typed client. No
  server actions that reach a database.
- **Server state lives in TanStack Query**, one `queryOptions` factory per resource in `src/lib/queries/`. Every query
  has a loading state, an error state with a retry, and an empty state that says what to do next.
- **The user is not a developer.** Labels say what a thing does for them ("Make the video"), not what it is called
  in the code ("Start make job").
- **Every text goes through `t`**, see "Texts and languages" below.
- **Beside the chat it is a panel.** In the Claude app's own browser (`useInClaude`) a project is one screen with a header,
  the video always in view and one bar at the bottom (`Panel` in `projects/[name]/moments.tsx`), from 420 px wide. What is
  for Claude is a phrase a tap copies (`SayToClaude`), never a link that opens another window.
- Keep a component beside the route that uses it; move it to `src/components/` when a second route needs it.

## A new screen or a visible redesign: design first

A new screen, section or component, or a visible redesign, is designed before it is coded. A small fix (a bug, a text, a
spacing) goes straight to code.

1. Look at the existing screens and components first.
2. Make 3 options that differ in layout or idea, not only in colour. Say in one line how each differs and which one you
   recommend.
3. Show desktop and mobile, light and dark, and the hover, loading, empty and error states that apply.
4. Wait for the owner to pick one. No code for the screen before that.
5. After coding, compare the result with the chosen design side by side, and fix the differences.

## Texts and languages

The app is in English, Spanish and Brazilian Portuguese. The code is in `packages/web/src/lib/i18n/`.

- The language is the browser's until the user picks one with `LanguageButton`, which keeps it in the `cs-locale` cookie.
- Write the text in English where it is used: `const t = useT()`, then `t('Make the video')`. The English is the key. Add the
  same line to `es.ts` and `pt.ts`: a text that is missing there is a type error. Give `aria-label`, `title` and
  `placeholder` the same treatment.
- A value goes in braces: `t('Version {revision}', { revision })`. A number form is "one | many", chosen by `n`:
  `t('{n} note | {n} notes', { n })`. A link or a button inside a sentence uses `Rich`, never two halves of a sentence.
- Two texts that are the same in English and not in Spanish get a mark after `#`, which is never shown: `t('All#videos')`.
- A sentence that the server or the pipeline wrote goes through `t.server(text)`. Its translation goes in `esServer` and
  `ptServer`; one that is not known there is shown as it came.
- What is stored or sent to an agent stays in English. Only what is shown is translated.
- Spanish says "tú" and Portuguese "você", in the plain words of someone who films videos. Use the word the dictionaries
  already have for a thing: a storyboard is "guion visual" and "roteiro visual".
- Texts are about a quarter longer than in English. Look at a new screen in all three, on a phone too.

## Components: in this order

1. An existing component as it is. 2. A new variant of it. 3. A new component, only when nothing fits: on a Base UI
primitive, in `packages/web/src/ui/`. The pull request says why the existing ones did not work.

| Need | Use |
|---|---|
| Buttons | `Button`, `ActionIcon` |
| Fields | `TextInput`, `PasswordInput`, `Textarea`, `NumberInput`, `Select`, `Slider`, `FileButton`, `FileInput`, `ColorInput`, `Checkbox` |
| Layout and text | `Stack`, `Group`, `Center`, `SimpleGrid`, `Card`, `Paper`, `Title`, `Text`, `Anchor`, `Code`, `List`, `Table` |
| On top of the page | `Modal`, `Menu`, `Tooltip`, `notifications` (toasts) |
| Waiting and status | `Skeleton`, `Loader`, `Alert`, `Badge`; `cs-pill` for a status, `cs-count` for a number |
| Tabs and filters | `Segment` in `src/components/segment.tsx` (the pill that slides), `Tabs` for the second level |
| A load that failed | `LoadError` in `src/components/query-state.tsx` |
| Copying a value | `CopyValue` in `src/components/copy-value.tsx` |
| Icons | `Icon` and `V2Icon` in `src/components/icons.tsx`: PosteAhora's own strokes, and Hugeicons. No other icon set |

## The look

| | |
|---|---|
| Fonts | Outfit for titles, Manrope for text, JetBrains Mono (`Dash Mono`) for code |
| Surfaces | A pale page (`--cs-page`) with white cards (`--cs-surface`); hairlines (`--cs-line`) instead of shadows |
| Buttons | Pills. Ink (`filled`) for the main one, white with a hairline (`default`) for the rest, purple (`filled` with `cs-create`) for making something, red (`data-danger`) for deleting |
| Colours with a meaning | Purple (`--cs-accent`): making and what is chosen on a timeline. Lime (`--cs-lime`): what is done well. Red (`--cs-danger`): deleting and errors |
| Corners | Cards 24px (`--cs-radius`), menus 20px, fields 12px, tooltips and icon buttons 10px |
| Motion | `--cs-open`, `--cs-spring`, `--cs-out`. A segmented control has one pill that slides (0.45s, `--cs-out`), never a background that jumps |

- **Light and dark.** `data-theme` on `<html>`: light, dark, or the system's. Every colour token has a value for both. Check
  every change in both.
- **Small screens** start at `48em`. Check every change there too.
- **Reduced motion.** A new animation is switched off under `prefers-reduced-motion: reduce`.
- **Focus** is always visible: `:focus-visible` in `globals.css` draws the ring. Do not remove it.
- **Tooltips always have a pointer tail.** `Tooltip` draws it by default; do not pass `withArrow={false}`.
- **No line ends with a single word alone.** Titles have `text-wrap: balance` and paragraphs `text-wrap: pretty`; give text
  in other elements the same.
