// The drawing kit of the theme Notes: a sheet of squared paper with its margin on the right, where the apps lay their buttons, a textbook face, a pen that circles and underlines, a marker
// under what matters, pictures held with tape. The hand all restrained themes share: library/_shared/calm/hand.js.
import {hand, facesFrom, blend, contrast, clamp, glide, part, soft, FOOT, TOP, WIDE, X} from '/library/_shared/calm/hand.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#2F5BD0', dark: '#1E2A44', light: '#FBFCFE', second: '#FFE362'};
/** The squares of the theme's own sets, by their main and second colour; and the sets on a dark sheet. */
const SQUARES = {'#2F5BD0#FFE362': '#DCE7F1', '#1F7A4D#D3F07A': '#DCEBDF', '#3A3A3A#FFC58A': '#E6E6E6', '#3B4BB0#FFC3D6': '#E6E3EE', '#8A4B1F#FFD37A': '#E1D3BB', '#0F6E84#A9E4F2': '#DDE8EA', '#8A3B78#FFE08A': '#EDE2E9', '#2A4FA8#FFC94D': '#EFE2A0', '#B9520E#C9EBD9': '#E3E8E4', '#F4D57A#45735F': '#2C5447', '#9FD0FF#3F6FA8': '#274C81', '#FFB871#64512F': '#292C33'}, NIGHT = ['#F4D57A#45735F', '#9FD0FF#3F6FA8', '#FFB871#64512F'];
const inks = ({main: Q, dark, light, second: Y}) => { const id = `${Q}${Y}`.toUpperCase(), [G, K] = NIGHT.includes(id) ? [dark, light] : [light, dark]; return {G, K, Q, Y, S: blend(G, K, .72), B: blend(G, Q, .34), L: SQUARES[id] ?? blend(G, Q, .16), hues: [Q, blend(G, Q, .5), Y, blend(G, K, .55)]}; };
/** How heavy the other faces of the theme are set: headings, small words. */
const WEIGHTS = {'Lora': 500, 'Caveat': 500, 'Source Serif 4': 400, 'Kalam': 400, 'Merriweather': 400, 'Patrick Hand': 400, 'PT Serif': 400, 'Pangolin': 400, 'Bitter': 400, 'Zilla Slab': 500, 'Roboto Slab': 400, 'IBM Plex Serif': 400, 'Handlee': 400, 'Spectral': 400, 'Piazzolla': 500, 'Alegreya': 500};
const FACES = {only: [['Literata', 500, -.02], ['Shantell Sans', 400]]};

export const {make, brush, piece} = hand({fallback: DEFAULT, inks, faces: facesFrom(FACES, ['Literata', 'Shantell Sans'], WEIGHTS), tools: k => {
  const {T, M, R, P, D, F, g, clip, photo, G, K, S, Q, Y, L} = k, round = {cap: 'round'};
  /** The marker: a stroke with uneven ends under a word whose foot is y. */
  const hi = (x, y, w, size, q = 1) => q <= 0 ? '' : F([[x - 5, y - size * .72], [x + (w + 8) * q, y - size * .8], [x + (w + 5) * q, y + size * .26], [x - 8, y + size * .3]], Y);
  const taped = (x, y, w, h, marks, turn = -1.4) => g({at: [x + w / 2, y + h / 2], turn}, R(x + 2, y + 5, w, h, K, 2, .13) + R(x, y, w, h, k.night ? '#F4F3EE' : '#FFFFFF', 2) + marks + R(x + w / 2 - 38, y - 12, 76, 25, Y, 1, .92));
  const squares = m => R(0, 0, 360, 640, G) + Array.from({length: 15}, (_, i) => k.line(i * 24 + 12, 0, i * 24 + 12, 640, L, 1)).join('') + Array.from({length: 27}, (_, i) => k.line(0, i * 24 + 8, 360, i * 24 + 8, L, 1)).join('') + (m ? k.line(310, 0, 310, 640, blend(G, Q, .42), 1.4) : '');
  return {
    size: 38, lead: 1.14, rad: 2, hi, taped, squares, ground: () => squares(true),
    title: (t, s, {size = k.size, y = TOP, room = WIDE} = {}) => k.in(t, .04, k.head(X, y + size * .78, s, size, K, {room})),
    page(t, {title = '', photo: i = null, share = .4, size = k.size} = {}) {
      const y0 = title ? TOP + k.tall(title, size) + 14 : TOP, y = i === null ? FOOT + 20 : 640 * (1 - share);
      return {m: k.ground() + (i === null ? '' : k.in(t, .1, taped(26, y + 6, 272, 640 - y + 30, clip(36, y + 16, 252, 640 - y, photo(i, 36, y + 16, 252, 640 - y))))) + (title ? k.title(t, title, {size}) : ''), x: X, y: y0, w: WIDE, h: Math.min(FOOT, y - 20) - y0, ax: X, a: 'start'};
    },
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const top = 640 * (1 - share), q = glide(part(t, 0, .6)), y0 = title ? TOP + k.tall(title, size) + 12 : TOP, w = 288, x = 20, h = 640 - top + 20;
      return {m: squares(true) + (q >= 1 ? taped(x, top + 8, w, h, k.window(x + 10, top + 18, w - 20, h, 1), -1) : k.window(x * q, (top + 18) * q, 360 - (360 - w) * q, 640, q)) + (title ? k.title(Math.max(0, t - .3), title, {size}) : ''), x: X, y: y0, w: WIDE, h: top - 14 - y0, ax: X, a: 'start', win: [x, top, w, h]};
    },
    panel: (x, y, w, h, {on = false} = {}) => R(x, y, w, h, on ? Y : k.W, 2) + P(`M${x} ${y}h${w}v${h}h${-w}Z`, null, {stroke: on ? Y : blend(G, Q, .42), sw: 1.4}),
    inkOf: () => K,
    row(x, y, w, h, {n, head, sub, value, on, q = 1}) {
      const base = y + h / 2 + (sub ? -3 : 10), l = n === undefined ? x : x + 50, room = w - (l - x) - (value ? 92 : 0);
      return (n === undefined ? '' : g({x: x + 20, y: base - 9}, D(LOOP, Q, 2.6, q, round)) + M(x + 20, base - 1, n, 24, Q, {a: 'middle'})) + (on ? hi(l, base, k.wide(head, 30), 30, q) : '') + T(l, base, head, 30, K, {fit: room}) + (sub ? M(l, base + 26, sub, 20, S, {fit: room}) : '') + (value ? M(x + w, base, value, 25, Q, {a: 'end', fit: 88}) : '');
    },
    tag(x, y, s, size = 18, {f = Y, c, a = 'start', room = WIDE} = {}) { const z = k.sized(s, size, room - 12, k.small), w = k.wide(s, z, k.small), l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w - 6 : x + 5; return F([[l - 7, y - size * 1.02], [l + w + 9, y - size * 1.12], [l + w + 6, y + size * .42], [l - 9, y + size * .46]], f) + M(l, y, s, z, c ?? k.on(f), {fit: w + 2}); },
    strike: (x, y, w, q) => D([[x, y + 3], [x + w * .3, y - 2], [x + w * .65, y + 2], [x + w, y - 3]], Q, 2.8, q, round),
    rule: (x, y, w, q = 1, colour = blend(G, Q, .5)) => D([[x, y], [x + w * .5, y + 1.6], [x + w, y - .6]], colour, 1.8, q, round),
    tick: (x, y, s = 22, q = 1, colour = Q) => D([[x - s * .46, y], [x - s * .14, y + s * .4], [x + s * .6, y - s * .55]], colour, 3, q, round),
    bar: (x, y, w, h, q, {i = 0, on = false} = {}) => R(x, y, w * q, h, on ? Q : k.hues[1 + i % 2], 1) + P(`M${x} ${y}h${w}v${h}h${-w}Z`, null, {stroke: Q, sw: 1.6}),
    col: (x, foot, w, h, q, {on = false} = {}) => R(x, foot - h * q, w, h * q, on ? Y : k.B, 1) + (h * q > 3 ? P(`M${x} ${foot}v${-h * q}h${w}v${h * q}`, null, {stroke: Q, sw: 2}) : ''),
    cardOf: (x, y, w, h) => g({at: [x + w / 2, y + h / 2], turn: -.8}, R(x + 2, y + 4, w, h, K, 2, .16) + R(x, y, w, h, k.CARD, 2) + Array.from({length: Math.floor(w / 24)}, (_, i) => k.line(x + 20 + i * 24, y, x + 20 + i * 24, y + h, L, 1)).join('') + Array.from({length: Math.floor((h - 6) / 24)}, (_, i) => k.line(x, y + 20 + i * 24, x + w, y + 20 + i * 24, L, 1)).join('') + R(x + w - 74, y - 9, 56, 20, Y, 1, .92)),
    CARD: G, pad: 18,
  };
}});
/** A loop drawn round a number with a pen, open where the pen left it. */
const LOOP = Array.from({length: 34}, (_, i) => { const a = -1.2 - i / 33 * 6.7, r = 20 - i * .09; return [Math.cos(a) * r, Math.sin(a) * r * .94]; });
