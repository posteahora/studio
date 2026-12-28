/** What picking a caption style changes in a storyboard, and which styles are offered first. No screen here: see `captions.tsx`. */
import type { LibraryItem } from '@contentskills/api-schema';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- a storyboard is authored JSON
type Loose = Record<string, any>;

/** The parts of a storyboard that say how the captions look, kept so that a pick can be undone. */
const PARTS = ['captions', 'captionTrack', 'style'] as const;
export type CaptionParts = Partial<Record<(typeof PARTS)[number], unknown>>;
export const captionParts = (storyboard: Loose): CaptionParts => Object.fromEntries(PARTS.filter((part) => part in storyboard).map((part) => [part, storyboard[part]]));

/** The storyboard with these captions in place of its own. */
export const withCaptionParts = (storyboard: Loose, parts: CaptionParts): Loose => ({ ...Object.fromEntries(Object.entries(storyboard).filter(([key]) => !(PARTS as readonly string[]).includes(key))), ...parts });

/**
 * The storyboard with one caption style from its first word to its last. A stretch that wore a style of its own gives it
 * up and keeps the rest (where it sits, whether it is hidden). `look` is what the storyboard's "style" stands for: its
 * captions would be drawn in place of the theme's, so they go and its colours and fonts stay.
 */
export function wearCaptions(storyboard: Loose, id: string, look: Loose | null): Loose {
  const next: Loose = { ...storyboard, captions: id };
  if (Array.isArray(storyboard.captionTrack)) {
    const track = storyboard.captionTrack
      .map((span: Loose | null) => (span && typeof span === 'object' ? Object.fromEntries(Object.entries(span).filter(([key]) => !['style', 'theme', 'profile', 'variant'].includes(key))) : span))
      .filter((span) => !span || typeof span !== 'object' || Object.keys(span).some((key) => key !== 'start' && key !== 'end'));
    if (track.length > 0) next.captionTrack = track;
    else delete next.captionTrack;
  }
  if (look?.captions) next.style = Object.fromEntries(Object.entries(look).filter(([key]) => key !== 'captions'));
  return next;
}

/** Whether a style can draw these words: some fonts have Latin letters only. */
export const canDraw = (item: LibraryItem, words: string) => !item.extra?.latinOnly || !/[^\P{L}\p{Script=Latin}]/u.test(words);

/**
 * The styles offered for a video: its theme's own, and of a theme with several looks only those of the look it wears.
 * The shared styles stand in where the theme has none that can draw these words.
 */
export function stylesFor(items: LibraryItem[], look: string | null, words: string): LibraryItem[] {
  const drawn = items.filter((item) => canDraw(item, words));
  const own = drawn.filter((item) => !item.extra?.shared && (!look || !item.extra?.variant || item.extra.variant === look));
  return own.length > 0 ? own : drawn.filter((item) => item.extra?.shared);
}

/** The few shown before "All": the one the video wears, then one of each group in turn, so that they differ from one another. */
export function firstStyles(items: LibraryItem[], current: string | null, count = 6): LibraryItem[] {
  const picked = items.filter((item) => item.id === current);
  const left = [...new Set(items.map((item) => item.group))].map((group) => items.filter((item) => item.group === group && item.id !== current));
  while (picked.length < count && left.some((list) => list.length > 0)) for (const list of left) if (list.length > 0 && picked.length < count) picked.push(list.shift()!);
  return picked;
}

/** The moment that shows a style best: near the start, while the longest word is being said. */
export function captionMoment(words: { start: number; end: number; label: string }[]): number | null {
  const from = words[0]?.start;
  if (from === undefined) return null;
  const longest = words.filter((word) => word.start < from + 5).reduce((best, word) => (word.label.length > best.label.length ? word : best));
  return Math.max(longest.start, longest.end - 0.05);
}
