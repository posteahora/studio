import type { Collection, LibraryItem } from '@contentskills/library';
import type { LibrarySets } from '../vendor/timeline.js';
import { variantsOf } from '../vendor/variant.js';

/** Finds a theme or UI kit by the name a storyboard uses; built-in or the user's own. */
export type ThemeLookup = (slug: string) => Collection | undefined;

const everyItem = (collection: Collection, categoryId?: string): { category: string; item: LibraryItem }[] =>
  collection.categories
    .filter((category) => !categoryId || category.id === categoryId)
    .flatMap((category) => [...category.items, ...category.retired].map((item) => ({ category: category.id, item })));

/** What every theme wears: the shared overlays and the scenes that play the user's own video ("moments"). */
const worn = (shared: Collection) => ['overlays', 'moments'].flatMap((category) => everyItem(shared, category));

const ids = (shared: Collection, categoryId: string) => everyItem(shared, categoryId).map(({ item }) => item.id);

/**
 * Everything a storyboard may reference in one theme: the theme's own catalogs,
 * the shared overlays and scenes every theme wears, and the effects shared by all themes.
 * Mirrors `readLibrary` in the open-source `pipeline/check.mjs`.
 */
export function librarySetsOf(theme: Collection, shared: Collection): LibrarySets {
  const sets: LibrarySets = { pieces: new Set(), captions: new Set(), effects: new Set(), transitions: new Set() };
  const needs: NonNullable<LibrarySets['needs']> = new Map();
  for (const { category, item } of [...everyItem(theme), ...worn(shared)]) {
    if (item.ref) sets.pieces.add(item.ref);
    const { variant, images } = item.extra ?? {};
    if (item.ref && category !== 'captions' && (variant || images) && !needs.has(item.ref)) {
      needs.set(item.ref, { ...(typeof variant === 'string' ? { variant } : {}), ...(typeof images === 'number' ? { images } : {}) });
    }
    if (category === 'captions') sets.captions.add(item.id);
    // Effects that change one frame at a time; the time-bending ones and the footage demos are not wired in.
    if (category === 'effects' && !['Time', 'On footage'].includes(item.group ?? '')) sets.effects.add(item.id);
    if (category === 'transitions') sets.transitions.add(item.id);
  }
  for (const id of ids(shared, 'captions')) sets.captions.add(id);
  for (const category of ['signature', 'overlay-fx', 'element-fx', 'edit-fx']) {
    for (const id of ids(shared, category)) sets.effects.add(id);
  }
  return { ...sets, needs, looks: variantsOf(theme.manifest.variants).map((look) => look.id) };
}

export const soundsOf = (shared: Collection) => new Set(ids(shared, 'sfx'));
export const musicOf = (shared: Collection) => ids(shared, 'music');

/** Pieces whose whole job is words on screen; captions already carry the words. */
export function wordPiecesOf(theme: Collection, shared: Collection): Set<string> {
  const words = new Set<string>();
  for (const { category, item } of [...everyItem(theme), ...worn(shared)]) {
    if (item.ref && (category === 'text' || ['Word', 'Labels', 'Type', 'Title cards'].includes(item.group ?? ''))) {
      words.add(item.ref);
    }
  }
  return words;
}

/** Pieces that may appear only so many times in one video (`maxPerVideo` in the catalog). */
export function pieceLimitsOf(theme: Collection, shared: Collection): Map<string, number> {
  const limits = new Map<string, number>();
  for (const { item } of [...everyItem(theme), ...worn(shared)]) {
    const max = item.extra?.maxPerVideo;
    if (item.ref && typeof max === 'number') limits.set(item.ref, max);
  }
  return limits;
}

/**
 * The props each piece fills with sample words and figures when a storyboard leaves them out (see
 * pipeline/sample-keys.mjs), by piece. Built once for a theme: a storyboard may name many overlays. The theme's piece
 * wins over the shared one.
 */
export function samplePropsByPiece(theme: Collection, shared: Collection): Map<string, string[]> {
  const byPiece = new Map<string, string[]>();
  for (const { item } of [...everyItem(theme), ...worn(shared)]) {
    if (!item.ref || byPiece.has(item.ref)) continue;
    byPiece.set(item.ref, Array.isArray(item.extra?.sampleProps) ? item.extra.sampleProps : []);
  }
  return byPiece;
}

/** The caption styles a storyboard in this theme can name, its own before the shared ones, and whether each reads over a bright or busy picture. */
export function captionStylesOf(theme: Collection, shared: Collection): { id: string; backed: boolean; variant?: unknown }[] {
  const own = everyItem(theme, 'captions');
  const rest = everyItem(shared, 'captions').filter(({ item }) => !own.some((mine) => mine.item.id === item.id));
  return [...own, ...rest].map(({ item }) => ({ id: item.id, backed: item.extra?.backed === true || item.extra?.inkOnLight === true, variant: item.extra?.variant }));
}

/** The theme's own transitions or effects, each with the look it was made for. */
export function namedItemsOf(theme: Collection, list: 'transitions' | 'effects'): { id: string; group?: string; variant?: unknown }[] {
  return everyItem(theme, list).map(({ item }) => ({ id: item.id, group: item.group ?? undefined, variant: item.extra?.variant }));
}

/** Whether an entry of a storyboard's "overlays", "effects", "transitions" or "captionTrack" names an item that is only among the retired ones: off the menu for a new choice. */
export function isHidden(list: string, entry: { piece?: string; name?: string; style?: string }, theme: Collection, shared: Collection): boolean {
  const shares: Record<string, string[]> = { overlays: ['overlays', 'moments'], effects: ['signature', 'overlay-fx', 'element-fx', 'edit-fx'], transitions: ['transitions'], captionTrack: ['captions'] };
  const from = shares[list];
  const used = { overlays: entry.piece, effects: entry.name, transitions: entry.name, captionTrack: entry.style }[list];
  if (!from || !used) return false;
  const own = list === 'overlays' ? theme.categories : theme.categories.filter((category) => category.id === (list === 'captionTrack' ? 'captions' : list));
  const categories = [...own, ...shared.categories.filter((category) => from.includes(category.id))];
  const has = (key: 'items' | 'retired') => categories.some((category) => category[key].some((item) => (list === 'overlays' ? item.ref : item.id) === used));
  return has('retired') && !has('items');
}
