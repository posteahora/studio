import type { LibraryItem } from '@contentskills/api-schema';
import { describe, expect, it } from 'vitest';
import { canDraw, captionMoment, captionParts, firstStyles, stylesFor, wearCaptions, withCaptionParts } from './caption-pick';

const item = (id: string, group: string, extra: Record<string, unknown> = {}) => ({ id, name: id, group, extra }) as unknown as LibraryItem;

describe('wearCaptions', () => {
  it('puts one style on the whole video: a stretch with its own style gives it up and keeps where it sits', () => {
    const before = { theme: 'modern', captions: 'clean', captionTrack: [{ start: 0, end: 2, style: 'burst' }, { start: 3, end: 4, style: 'slab', dy: -200 }, { start: 5, end: 6, hide: true }] };
    expect(wearCaptions(before, 'neon', null)).toEqual({ theme: 'modern', captions: 'neon', captionTrack: [{ start: 3, end: 4, dy: -200 }, { start: 5, end: 6, hide: true }] });
    expect(wearCaptions({ captionTrack: [{ start: 0, end: 2, style: 'burst' }] }, 'neon', null)).toEqual({ captions: 'neon' });
  });

  it('takes the captions out of a look that would draw its own, and leaves a look without them named', () => {
    expect(wearCaptions({ style: 'profile' }, 'neon', { colors: { accent: '#FF0000' }, captions: { font: 'Inter' } })).toEqual({ captions: 'neon', style: { colors: { accent: '#FF0000' } } });
    expect(wearCaptions({ style: 'profile' }, 'neon', { colors: {} })).toEqual({ captions: 'neon', style: 'profile' });
  });

  it('is undone whole, without touching what changed beside it', () => {
    const before = { theme: 'modern', style: 'profile', captionTrack: [{ start: 0, end: 2, style: 'burst' }] };
    const worn = { ...wearCaptions(before, 'neon', { captions: {} }), title: 'New title' };
    expect(withCaptionParts(worn, captionParts(before))).toEqual({ ...before, title: 'New title' });
  });
});

describe('the styles on offer', () => {
  it('leaves out a font without the letters of the words, and only then', () => {
    const latin = item('clean', 'Calm', { latinOnly: true });
    expect(canDraw(latin, '¿Cómo publico en 4 redes? Ação!')).toBe(true);
    expect(canDraw(latin, 'Как я публикую')).toBe(false);
    expect(canDraw(item('outline', 'Loud'), 'Как я публикую')).toBe(true);
  });

  it('are the theme’s own, of the look the video wears', () => {
    const items = [item('quest-a', 'Quest', { variant: 'quest' }), item('arcade-a', 'Arcade', { variant: 'arcade' }), item('any', 'Every look'), item('clean', 'Calm', { shared: true })];
    expect(stylesFor(items, 'quest', 'Hola').map(({ id }) => id)).toEqual(['quest-a', 'any']);
    expect(stylesFor(items, null, 'Hola').map(({ id }) => id)).toEqual(['quest-a', 'arcade-a', 'any']);
  });

  it('are the shared ones only where the theme has none that can draw the words', () => {
    const shared = item('outline', 'Loud', { shared: true });
    expect(stylesFor([shared], null, 'Hola')).toEqual([shared]);
    expect(stylesFor([item('old', 'Quiet', { latinOnly: true }), shared], null, 'Привет')).toEqual([shared]);
  });

  it('starts with the one the video wears, then one of each group', () => {
    const items = [item('a', 'Quiet'), item('b', 'Quiet'), item('c', 'Every day'), item('d', 'Loud'), item('e', 'Loud')];
    expect(firstStyles(items, 'e', 4).map(({ id }) => id)).toEqual(['e', 'a', 'c', 'd']);
    expect(firstStyles(items, null, 2).map(({ id }) => id)).toEqual(['a', 'c']);
  });

  it('shows a moment while the longest of the first words is said', () => {
    expect(captionMoment([])).toBeNull();
    expect(captionMoment([{ start: 0, end: 0.3, label: 'Te' }, { start: 0.3, end: 1, label: 'cuento' }, { start: 9, end: 10, label: 'plataformas' }])).toBe(0.95);
  });
});
