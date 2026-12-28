// The drawing kit of the theme Label: the label on a good jar. A straight box with one thin line inside, narrow capitals set in the middle,
// a sturdy serif for the small words, nothing else. The hand all restrained themes share: library/_shared/calm/hand.js.
import {hand, facesFrom, blend, glide, part, FOOT} from '/library/_shared/calm/hand.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#1D5644', dark: '#14302A', light: '#FBFBF7', second: '#F2D98A'};
/** The third field of the theme's own sets, by their main and second colour. */
const FIELDS = {'#1D5644#F2D98A': '#A9CBD0', '#1F3F73#F2DFA6': '#B5CBE6', '#4A2A1C#F0CFA0': '#D8BBA4', '#1E1E1E#EDE3CC': '#C9C7BE', '#4B2446#EBC45E': '#D9C3D4', '#4E5524#EFE3A6': '#C9D0A4', '#0F5E66#F8CFA4': '#A8D6D6', '#7A3350#F6D3CB': '#E3B7BE', '#8A4F1D#F6DFA9': '#E6C49A', '#2A5F8F#F7E886': '#BFDCEE', '#36423F#D5E0BE': '#B4C2BC', '#33346E#F9D2B0': '#C3C6E6'};
const inks = ({main: Q, dark: K, light: W, second: Y}) => { const B = FIELDS[`${Q}${Y}`.toUpperCase()] ?? blend(W, Q, .35); return {G: Y, K, Q, Y, B, W, S: blend(K, W, .25), L: blend(W, K, .14), CARD: W, CQ: Q, hues: [Q, Y, B, blend(Q, W, .35)]}; };
/** How heavy the other faces of the theme are set: headings, small words. */
const WEIGHTS = {'Oswald': 400, 'Lora': 500, 'League Gothic': 400, 'Libre Caslon Text': 400, 'Antonio': 300, 'Cormorant Garamond': 600, 'Sofia Sans Extra Condensed': 500, 'Literata': 400, 'Bebas Neue': 400, 'Old Standard TT': 400, 'Fira Sans Extra Condensed': 500, 'Bitter': 400, 'Saira Extra Condensed': 500, 'Zilla Slab': 500, 'Big Shoulders': 600, 'DM Serif Text': 400, 'Yanone Kaffeesatz': 400, 'Alegreya': 500, 'Roboto Condensed': 500, 'Roboto Slab': 400, 'Pathway Gothic One': 400, 'Playfair Display': 500};
const FACES = {only: [['Barlow Condensed', 600, .01], ['Young Serif', 400]]};
const up = s => String(s ?? '').toLocaleUpperCase();

export const {make, brush, piece} = hand({fallback: DEFAULT, inks, faces: facesFrom(FACES, ['Barlow Condensed', 'Young Serif'], WEIGHTS), tools: k => {
  const {T: plain, M, R, P, clip, photo, G, K, S, Q, Y, B, W} = k, T = (x, y, s, z, c, o) => plain(x, y, up(s), z * 1.16, c, o);
  const frame = (x, y, w, h, c, sw = 1.4) => P(`M${x} ${y}h${w}v${h}h${-w}Z`, null, {stroke: c, sw});
  /** The label: a field with one thin line inside its edge. */
  const lab = (x, y, w, h, f = W, s = K) => R(x, y, w, h, f) + frame(x + 8, y + 8, w - 16, h - 16, s);
  const head = (x, y, s, size, colour = K, {room = 260, most = 2, a = 'start', lead = 1, up: _, ...o} = {}) => { const z = size * 1.16, w = k.wrap(up(s), z, room, most); return w.rows.map((r, i) => plain(x, y + i * w.size * lead, r, w.size, colour, {a, fit: room, ...o})).join(''); };
  return {
    size: 41, lead: 1, T, head, lab, frame, up, pad: 18,
    wide: (s, size, face) => face ? k.wideOf(s, size, face) : k.wideOf(up(s), size * 1.16), sized: (s, size, room, face) => face ? k.sizedOf(s, size, room, face) : k.sizedOf(up(s), size * 1.16, room) / 1.16,
    tall: (s, size, room = 260, most = 2) => { const w = k.wrap(up(s), size * 1.16, room, most); return w.rows.length * w.size; },
    ground: (_, whole = true) => R(0, 0, 360, 640, G) + (whole ? R(0, 560, 360, 80, Q) : ''),
    title: (t, s, {size = k.size, y = 112, room = 256} = {}) => { const h = k.tall(s, size, room); return k.in(t, .06, head(162, y + size * .9, s, size, K, {room, a: 'middle'}) + k.line(32, y + h + 8, 292, y + h + 8, K, 1.4)); },
    page(t, {title = '', photo: i = null, share = .4, size = k.size} = {}) {
      const y0 = title ? 112 + k.tall(title, size, 256) + 20 : 114, y = i === null ? 0 : 640 * (1 - share), foot = i === null ? 520 : 640;
      return {m: k.ground(t, i === null) + (i === null ? lab(14, 88, 296, foot - 88) : R(14, 88, 296, 560, W) + k.shown(t, .1, i, 22, y, 280, 648 - y) + P(`M22 ${y}V96H302V${y}`, null, {stroke: K, sw: 1.4})) + (title ? k.title(t, title, {size}) : ''), x: 32, y: y0, w: 260, h: (i === null ? 496 : Math.min(FOOT, y - 16)) - y0, ax: 162, a: 'middle'};
    },
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const y = 640 * (1 - share), q = glide(part(t, 0, .6)), y0 = title ? 112 + k.tall(title, size, 256) + 20 : 114;
      return {m: k.ground(t, false) + R(14, 88, 296, 560, W) + k.window(22 * q, y * q, 360 - 80 * q, 640 - (y - 8) * q, 1) + P(`M22 ${y}V96H302V${y}`, null, {stroke: K, sw: 1.4, o: q}) + (title ? k.title(Math.max(0, t - .3), title, {size}) : ''), x: 32, y: y0, w: 260, h: y - 16 - y0, ax: 162, a: 'middle', win: [22, y, 280, 648 - y]};
    },
    panel: (x, y, w, h, {on = false, i = 0} = {}) => R(x, y, w, h, on ? Q : [Y, B][i % 2]),
    inkOf: lit => lit ? k.on(Q) : K,
    rule: (x, y, w, q = 1, colour = K) => k.line(x + w * (1 - q) / 2, y, x + w * (1 + q) / 2, y, colour, 1.2),
    row(x, y, w, h, {n, head: s, sub, value, q = 1}) {
      if (n === undefined && value === undefined) return T(x + w / 2, y + h / 2 + (sub ? -1 : 10), s, 28, K, {a: 'middle', fit: w}) + (sub ? M(x + w / 2, y + h / 2 + 22, sub, 18, S, {a: 'middle', fit: w}) : '') + k.rule(x, y + h, w, q);
      const base = y + h / 2 + (sub ? -2 : 10), l = x + (n === undefined ? 0 : 40), room = w - (l - x) - (value ? 96 : 0); return (n === undefined ? '' : T(x, base + (sub ? 8 : 0), n, 34, Q)) + (n === undefined ? M(l, base, s, 24, K, {fit: room}) : T(l, base, s, 29, K, {fit: room})) + (sub ? M(l, base + 23, sub, 18, S, {fit: room}) : '') + (value ? T(x + w, base, value, 27, K, {a: 'end', fit: 92}) : '') + k.rule(x, y + h, w, q);
    },
    tag(x, y, s, size = 18, {f = Q, c, a = 'start', room = 260} = {}) { const z = size * 1.16, w = Math.min(room, k.wideOf(up(s), z) + size * 1.2), l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x; return R(l, y - size * 1.24, w, size * 1.7, f) + plain(l + w / 2, y, up(s), z, c ?? k.on(f), {a: 'middle', fit: w - size * .8}); },
    col: (x, foot, w, h, q, {on = false} = {}) => R(x, foot - h * q, w, h * q, on ? Q : B),
    bar: (x, y, w, h, q, {i = 0, on = false} = {}) => R(x, y, w * q, h, on ? Q : [B, Y][i % 2]) + k.line(x, y + h, x + w, y + h, K, 1.2),
    arrive: (q, x, y, w, h, marks) => k.g({at: [x + w / 2, y + h / 2], sy: q}, marks),
  };
}});
