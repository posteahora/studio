import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { settingsProblems } from '../src/index';
import { coloursOf, contrast, isReadable, matchPalette, paletteOf, paletteProblem, READABLE, setsOf } from '../vendor/palette.js';

const theme = JSON.parse(readFileSync(new URL('../../../library/themes/modern/theme.json', import.meta.url), 'utf8')) as { palettes: Record<string, string>[] };
const own = { main: '#824CFF', dark: '#110D1C', light: '#F6F2FF', second: '#F6F2FF' };

describe('the colours of a video', () => {
  it('starts Cutline in black and white, and every set of it can be read', () => {
    expect(theme.palettes[0]).toMatchObject({ id: 'black-white', main: '#FFFFFF', dark: '#111111' });
    expect(setsOf(theme.palettes)).toHaveLength(12);
    for (const set of setsOf(theme.palettes)) expect(isReadable(set), set.id).toBe(true);
  });

  it('takes a set by its id or four colours, and says what is wrong with anything else', () => {
    expect(paletteProblem(undefined, theme.palettes)).toBeNull();
    expect(paletteProblem('blue-lemon', theme.palettes)).toBeNull();
    expect(paletteProblem({ ...own, name: 'My brand' }, theme.palettes)).toBeNull();
    expect(paletteProblem('sunset', theme.palettes, 'modern')).toContain('"sunset" does not exist in modern. Use one of: black-white, orange');
    expect(paletteProblem({ ...own, dark: 'black' }, theme.palettes)).toContain('"palette.dark" is not a colour');
    expect(paletteProblem({ ...own, main: '#824CFF;background:url(//x)' }, theme.palettes)).toContain('"palette.main" is not a colour');
    expect(paletteProblem({ ...own, glow: '#FFFFFF' }, theme.palettes)).toContain('no "glow"');
    expect(paletteProblem('orange', undefined, 'fashion')).toContain('Remove "palette"');
  });

  it('falls back to the theme’s first set rather than drawing with something that is not a colour', () => {
    expect(paletteOf({ ...own, main: 'red' }, theme.palettes)?.main).toBe('#FFFFFF');
    expect(paletteOf('nope', theme.palettes)?.dark).toBe('#111111');
    expect(paletteOf('orange', [{ id: 'orange', main: 'url(#a)', dark: '#111111', light: '#FFFFFF', second: '#FFFFFF' }])).toBeNull();
    expect(paletteOf('orange', undefined)).toBeNull();
  });

  it('matches the other three to any main colour so that text can be read', () => {
    for (const main of ['#000000', '#FFFFFF', '#808080', '#824CFF', '#FFD23F', '#1E7A45', '#C91B36', '#00FFFF']) {
      const set = matchPalette(main);
      expect(set.main).toBe(main);
      expect(contrast(set.dark, set.light), main).toBeGreaterThanOrEqual(READABLE);
      expect(paletteProblem(set, theme.palettes)).toBeNull();
    }
    expect(isReadable({ ...own, dark: '#EEEEEE' })).toBe(false);
  });

  it('finds the colour a picture is remembered by, not its background', () => {
    const pixels: number[] = [];
    for (let i = 0; i < 1000; i++) pixels.push(...(i < 80 ? [255, 90, 31, 255] : i < 140 ? [20, 42, 92, 255] : i < 200 ? [0, 255, 0, 0] : [250, 250, 250, 255]));
    const found = coloursOf(pixels);
    expect(found[0]).toBe('#FF5A1F');
    expect(found).toContain('#142A5C');
    expect(found).not.toContain('#00FF00'); // see-through
    expect(coloursOf([])).toEqual([]);
  });
});

describe('colour sets in the settings', () => {
  const named = (name: string) => ({ name, ...own });
  it('keeps up to 20, each with a name of its own and four colours', () => {
    expect(settingsProblems({ palettes: [named('My brand'), named('Summer')], palette: 'black-white' })).toEqual([]);
    expect(settingsProblems({ palette: named('My brand') })).toEqual([]);
    expect(settingsProblems({ palettes: Array.from({ length: 21 }, (_, i) => named(`Set ${i}`)) })[0]).toContain('You can keep 20');
    expect(settingsProblems({ palettes: [named('A'), named('A')] })[0]).toContain('same name');
    expect(settingsProblems({ palettes: [{ ...named('A'), light: '#FFF' }] })).toHaveLength(1);
    expect(settingsProblems({ palettes: [own] })).toHaveLength(1);
    expect(settingsProblems({ palette: '../x' })).toHaveLength(1);
    expect(settingsProblems({ palette: { ...own, extra: 1 } })).toHaveLength(1);
  });
});
