import { describe, expect, it } from 'vitest';
import { readPaletteSpec } from './palette-spec';

const own = { main: '#824CFF', dark: '#110D1C', light: '#F6F2FF', second: '#F6F2FF' };

describe('readPaletteSpec', () => {
  it('reads a set by its id, or four colours with their name', () => {
    expect(readPaletteSpec('orange')).toBe('orange');
    expect(readPaletteSpec({ ...own, name: 'My brand' })).toEqual({ ...own, name: 'My brand' });
  });

  it('reads anything the page could not show as no choice, so the video still opens', () => {
    for (const value of [undefined, null, 7, [], {}, { ...own, dark: 'black' }, { ...own, main: null }]) expect(readPaletteSpec(value)).toBeUndefined();
    expect(readPaletteSpec({ ...own, name: { a: 1 } })).toEqual(own);
  });
});
