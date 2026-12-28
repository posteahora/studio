// COPIED from library/_shared/palette.js in this repository.
// Do not edit here. Change library/_shared/palette.js, then run: npm run engine:sync
// The colours of one video: four roles that every block of a recolourable theme is drawn with.
//   main     titles and big blocks
//   dark     dark backgrounds, and text on light ones
//   light    light backgrounds, and text on dark ones
//   second   names and small details
//
// A theme that takes a colour set lists its own in theme.json ("palettes", the first is the default). A storyboard
// chooses with "palette": the id of one of them, or its own colours {"main", "dark", "light", "second"} as #RRGGBB.
// Everything here is pure: the renderer, the live preview, the checker and the web app all use this one file (the
// service has a copy, packages/engine/vendor/palette.js, made by npm run engine:sync).

export const ROLES = ['main', 'dark', 'light', 'second'];
export const HEX = /^#[0-9a-fA-F]{6}$/;
/** Below this contrast (WCAG AA for text) words in the dark colour on the light one, or the other way round, are hard to read. */
export const READABLE = 4.5;

const isObject = value => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
/** A theme's colour sets that can be drawn with: a private theme is its owner's file, so each colour is checked here too. */
export const setsOf = palettes => (Array.isArray(palettes) ? palettes : []).filter(set => isObject(set) && typeof set.id === 'string' && ROLES.every(role => typeof set[role] === 'string' && HEX.test(set[role])));
/** The one ground a colour set may put every screen on ("ground" in theme.json): dark, main or light. Left out, each screen has its own. */
const GROUNDS = ['dark', 'main', 'light'];
const rolesOf = from => ({...Object.fromEntries(ROLES.map(role => [role, String(from[role]).toUpperCase()])), ...(GROUNDS.includes(from.ground) ? {ground: from.ground} : {})});

/** What is wrong with a storyboard's "palette", as a sentence, or null. `palettes` are the theme's own (theme.json). */
export function paletteProblem(spec, palettes, theme = 'this theme') {
  if (spec === undefined || spec === null) return null;
  const ids = setsOf(palettes).map(p => p.id);
  if (!ids.length) return `The theme "${theme}" has one set of colours, so "palette" does nothing there. Remove "palette" from the storyboard.`;
  if (typeof spec === 'string') return ids.includes(spec) ? null : `The colour set "${spec.slice(0, 60)}" does not exist in ${theme}. Use one of: ${ids.join(', ')}, or your own colours: {"main": "#FFE100", "dark": "#14140F", "light": "#FFFFFF", "second": "#FFFFFF"}.`;
  const shape = '"palette" is the id of one of the theme\'s colour sets, or your own colours: {"main", "dark", "light", "second"}, each written like #824CFF.';
  if (!isObject(spec)) return shape;
  const extra = Object.keys(spec).filter(key => key !== 'name' && !ROLES.includes(key));
  if (extra.length) return `"palette" has no "${extra[0].slice(0, 40)}". ${shape}`;
  if (spec.name !== undefined && !(typeof spec.name === 'string' && spec.name.length <= 40)) return '"palette.name" is text of at most 40 characters.';
  const wrong = ROLES.find(role => !(typeof spec[role] === 'string' && HEX.test(spec[role])));
  return wrong ? `"palette.${wrong}" is not a colour. A colour code looks like this: #824CFF.` : null;
}

/** The four colours to draw with, or null for a theme without colour sets. Anything that is not a valid choice falls back to the theme's default. */
export function paletteOf(spec, palettes) {
  const own = setsOf(palettes); if (!own.length) return null;
  if (isObject(spec) && !paletteProblem(spec, own)) return rolesOf(spec);
  return rolesOf(own.find(p => typeof spec === 'string' && p.id === spec) ?? own[0]);
}

/**
 * The colours a video wears: its "palette", with the colours of a style ("style" in the storyboard, library/_shared/style.js)
 * laid over them where it sets any. Null for a theme without colour sets.
 */
export function wornPalette(spec, palettes, style = null) {
  const palette = paletteOf(spec, palettes), own = style?.colors;
  if (!palette || !own) return palette;
  for (const [role, key] of [['main', 'accent'], ['second', 'accent2'], ['dark', 'ink'], ['light', 'paper']]) if (HEX.test(own[key] ?? '')) palette[role] = own[key].toUpperCase();
  return palette;
}

// ---------------------------------------------------------------- colour arithmetic
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const hexOf = values => '#' + values.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('').toUpperCase();
const luminance = hex => { const [r, g, b] = rgb(hex).map(v => v / 255).map(x => (x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4)); return .2126 * r + .7152 * g + .0722 * b; };
/** WCAG contrast of two colours, 1 to 21. */
export const contrast = (a, b) => { const [x, y] = [luminance(a), luminance(b)]; return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
/** `a` with a share `q` (0..1) of `b` in it. */
export const blend = (a, b, q) => { const [x, y] = [rgb(a), rgb(b)]; return hexOf(x.map((v, i) => v + (y[i] - v) * q)); };
/** [hue 0..360, saturation 0..1, lightness 0..1] */
function hsl(hex) {
  const [r, g, b] = rgb(hex).map(v => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return [0, 0, l];
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, d / (1 - Math.abs(2 * l - 1)), l];
}
function fromHsl(h, s, l) {
  const a = s * Math.min(l, 1 - l), part = n => { const k = (n + h / 30) % 12; return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))); };
  return hexOf([part(0), part(8), part(4)]);
}

/** A dark, a light and a second colour that go with one main colour. */
export function matchPalette(main) {
  const [h, s] = hsl(main), soft = Math.min(s, .5), light = fromHsl(h, soft, .97);
  return {main: main.toUpperCase(), dark: fromHsl(h, soft * .9, .1), light, second: light};
}
/** Whether words read in every block: the dark and the light colour are the text on everything. */
export const isReadable = palette => contrast(palette.dark, palette.light) >= READABLE;

/**
 * Every colour the blocks use, worked out from the four: what is written on each, the colour a mark takes on the dark
 * ground (the main one, unless it would be lost there), and the greys between dark and light.
 */
export function shadesOf(palette) {
  const {main, dark, light, second} = palette, on = bg => (contrast(bg, dark) >= contrast(bg, light) ? dark : light);
  const mark = contrast(main, dark) >= 3 ? main : contrast(second, dark) >= 3 ? second : light;
  const spark = contrast(second, dark) >= 3 ? second : mark;                         // the word that stands out on a dark plate where the main colour is a plate itself
  const item = main === light ? second : main;                                      // the one row of a list that stands out from the light ones
  const button = contrast(main, dark) > 3 ? dark : second;                          // a plate laid on the main colour
  const tag = contrast(main, light) >= 1.25 ? main : dark;                          // a label laid on the light colour
  const paper = GROUNDS.includes(palette.ground) ? palette[palette.ground] : light;  // what the screens of the set are laid on, and what is written on it
  return {paper, ink: on(paper), main, dark, light, second, onMain: on(main), onSecond: on(second), mark, onMark: on(mark), spark, tag, onTag: on(tag), item, onItem: on(item), button, onButton: on(button),
    deep: blend(dark, '#000000', .35), graphite: blend(dark, light, .13), line: blend(dark, light, .2), mute: blend(dark, light, .38), dim: blend(dark, light, .62), bone: blend(light, dark, .12)};
}
// ---------------------------------------------------------------- colours out of a picture
/**
 * The colours a picture (a frame of the video, a logo) is remembered by: up to `count`, the strongest first, none close
 * to another. `pixels` is RGBA, as a canvas gives it; see-through pixels are skipped.
 */
export function coloursOf(pixels, count = 5) {
  const cells = new Map(); let seen = 0;
  for (let i = 0; i + 3 < pixels.length; i += 4) {
    if (pixels[i + 3] < 128) continue; seen++;
    const [r, g, b] = [pixels[i], pixels[i + 1], pixels[i + 2]], key = (r >> 4) << 8 | (g >> 4) << 4 | b >> 4, cell = cells.get(key);
    if (cell) { cell[0]++; cell[1] += r; cell[2] += g; cell[3] += b; } else cells.set(key, [1, r, g, b]);
  }
  if (!seen) return [];
  const ranked = [...cells.values()].map(([n, r, g, b]) => {
    const c = [r / n, g / n, b / n], max = Math.max(...c), min = Math.min(...c), strength = (max - min) / 255;
    // A small patch of real colour says more about the picture than a wide grey wall; near-black and near-white say little.
    return {c, score: Math.sqrt(n / seen) * (.04 + strength * strength)};
  }).sort((a, b) => b.score - a.score);
  const out = [];
  for (const {c} of ranked) { if (out.length >= count) break; if (out.every(o => Math.hypot(...o.map((v, i) => v - c[i])) > 70)) out.push(c); }
  return out.map(hexOf);
}
