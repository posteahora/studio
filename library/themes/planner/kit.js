// The drawing kit of the theme Planner: index cards with tabs in soft colours, one behind the other, down to the foot of the frame; boxes to
// tick. The hand all restrained themes share: library/_shared/calm/hand.js.
import {hand, facesFrom, blend, glide, part, FOOT} from '/library/_shared/calm/hand.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#B7D3EE', dark: '#22262E', light: '#DDE4EC', second: '#F7DF8E'};
/** Green, card and coral of the theme's own sets, by their main and second colour; and the sets on a dark table. */
const MORE = {'#B7D3EE#F7DF8E': ['#C3DBB3', '#FDFDFC', '#F3BFA6'], '#F5B9A8#FBE0A2': ['#C9DDB5', '#FFFDFB', '#F2C6D4'], '#9FD0DA#F3E3B2': ['#A9D5C3', '#FCFEFD', '#B9C9EA'], '#E3B27A#F1D896': ['#C5C795', '#FEFCF8', '#DBA58D'], '#C9CCCF#FFD84A': ['#D6D9DB', '#FFFFFF', '#B7BBBF'], '#BFD8A6#F6E79A': ['#9CC7A0', '#FDFEFA', '#EFC7B0'], '#C7BDE8#F6E2A8': ['#B8D0EC', '#FEFDFF', '#EBC3DC'], '#CDB199#F0DDBF': ['#D9C7A3', '#FDFAF6', '#B99A86'], '#A9C6EE#D7E4F7': ['#8FB1E0', '#FCFDFF', '#F4D28A'], '#C9E07A#FFE27A': ['#FFC07A', '#FEFEF9', '#A8D8C8'], '#E8B9BE#F3E2CB': ['#BCCBB0', '#FEFBFA', '#D5A3A8'], '#3D5A7A#75602F': ['#446150', '#2A2E37', '#7C4E3E']}, NIGHT = ['#3D5A7A#75602F'];
const inks = ({main: A, dark, light, second: Y}) => { const id = `${A}${Y}`.toUpperCase(), night = NIGHT.includes(id), [G, K] = night ? [dark, light] : [light, dark], [green, W, C] = MORE[id] ?? [blend(A, Y, .5), night ? blend(G, '#FFFFFF', .08) : '#FDFDFC', blend(Y, '#F08A6A', .35)]; return {G, K, A, green, coral: C, W, Q: Y, B: A, S: blend(K, W, .35), L: blend(W, K, .1), CQ: Y, CP: K, hues: [Y, A, green, C]}; };
/** How heavy the other faces of the theme are set: headings, small words. */
const WEIGHTS = {'Figtree': [500, 500], 'Nunito': [600, 600], 'Outfit': [400, 400], 'Plus Jakarta Sans': [500, 500], 'Rubik': [400, 400], 'Quicksand': [500, 600], 'Albert Sans': [400, 500], 'Lexend': [400, 400], 'Urbanist': [400, 500], 'Wix Madefor Display': [500, 500], 'Comfortaa': [400, 500]};
const FACES = {only: [['Onest', 600, -.025], ['Onest', 500, -.01]]};

export const {make, brush, piece} = hand({fallback: DEFAULT, inks, faces: facesFrom(FACES, ['Onest', 'Onest'], WEIGHTS), tools: k => {
  const {T, M, R, P, D, clip, photo, G, K, S, Q, A, green, coral, W, L} = k;
  /** An index card with its tab from tx, tw wide, and a word on it. */
  const tab = (x, y, w, h, f, tx, tw, s = '') => P(`M${x} ${y + 10}V${y + h}H${x + w}V${y + 10}a10 10 0 0 0 -10 -10H${tx + tw + 18}c-10 0 -10 -26 -20 -26H${tx + 8}c-10 0 -10 26 -20 26H${x + 10}a10 10 0 0 0 -10 10Z`, f) + (s === '' ? '' : M(tx + tw / 2, y + 2, s, 18, k.on(f), {a: 'middle', fit: tw - 8}));
  const box = (x, y, s, q = 0) => R(x, y, s, s, q > 0 ? K : 'transparent', s * .27) + P(`M${x + s * .27} ${y}h${s * .46}a${s * .27} ${s * .27} 0 0 1 ${s * .27} ${s * .27}v${s * .46}a${s * .27} ${s * .27} 0 0 1 ${-s * .27} ${s * .27}h${-s * .46}a${s * .27} ${s * .27} 0 0 1 ${-s * .27} ${-s * .27}v${-s * .46}a${s * .27} ${s * .27} 0 0 1 ${s * .27} ${-s * .27}Z`, null, {stroke: K, sw: 2}) + (q > 0 ? D([[x + s * .24, y + s * .52], [x + s * .44, y + s * .72], [x + s * .78, y + s * .28]], W, s * .13, q, {cap: 'round'}) : '');
  const table = (t = 9) => { const q = i => 60 * (1 - glide(part(t, i * .07, .5))); return R(0, 0, 360, 640, G) + tab(14, 92 + q(0), 300, 560, A, 218, 72) + tab(14, 104 + q(1), 300, 560, green, 126, 72) + tab(14, 116 + q(2), 300, 560, W, 34, 72); };
  return {
    size: 36, lead: 1.08, rad: 10, pen: K, tab, box, pad: 18, ground: table,
    title: (t, s, {size = k.size, y = 134, room = 264} = {}) => k.in(t, .12, k.head(32, y + size * .78, s, size, K, {room})),
    page(t, {title = '', photo: i = null, share = .4, size = k.size} = {}) {
      const y0 = title ? 134 + k.tall(title, size, 264) + 14 : 134, y = i === null ? FOOT + 20 : 640 * (1 - share);
      return {m: table(t) + (i === null ? '' : k.in(t, .15, clip(26, y, 276, 660 - y, photo(i, 26, y, 276, 660 - y), 10))) + (title ? k.title(t, title, {size}) : ''), x: 32, y: y0, w: 264, h: Math.min(FOOT, y - 18) - y0, ax: 32, a: 'start'};
    },
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const y = 640 * (1 - share), q = glide(part(t, 0, .6)), y0 = title ? 134 + k.tall(title, size, 264) + 12 : 134;
      return {m: table() + k.window(26 * q, y * q, 360 - 84 * q, 640 - (y - 20) * q, q) + (title ? k.title(Math.max(0, t - .3), title, {size}) : ''), x: 32, y: y0, w: 264, h: y - 16 - y0, ax: 32, a: 'start', win: [26, y, 276, 660 - y]};
    },
    panel: (x, y, w, h, {on = false, i = 0} = {}) => R(x, y, w, h, on ? K : [A, green, coral, Q][i % 4], 10),
    inkOf: lit => lit ? k.on(K) : k.on(A),
    row(x, y, w, h, {n, head, sub, value, on, q = 1}) {
      const base = y + h / 2 + (sub ? -2 : 9), l = x + (n === undefined ? 0 : 46), room = w - (l - x) - (value ? 90 : 0);
      return (n === undefined ? '' : R(x, base - 24, 32, 32, k.hues[(n - 1) % 4], 9) + M(x + 16, base - 1, n, 20, k.on(k.hues[(n - 1) % 4]), {a: 'middle'})) + T(l, base, head, 26, K, {fit: room}) + (sub ? M(l, base + 23, sub, 18, S, {fit: room}) : '') + (value ? M(x + w, base, value, 23, K, {a: 'end', fit: 86}) : '') + k.rule(x, y + h, w, q);
    },
    tag(x, y, s, size = 18, {f = Q, c, a = 'start', room = 264} = {}) { const z = k.sized(s, size, room - size * 1.4, k.small), w = k.wide(s, z, k.small) + size * 1.4, l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x; return R(l, y - size * 1.2, w, size * 1.76, f, 9) + M(l + w / 2, y, s, z, c ?? k.on(f), {a: 'middle', fit: w}); },
    tick: (x, y, s = 22, q = 1) => box(x - s / 2, y - s / 2, s, q),
    bar: (x, y, w, h, q, {i = 0, on = false} = {}) => R(x, y, w, h, L, Math.min(8, h / 2)) + R(x, y, Math.max(w * q, q ? h : 0), h, on ? K : k.hues[i % 4], Math.min(8, h / 2)),
    col: (x, foot, w, h, q, {on = false, i = 0} = {}) => R(x, foot - h * q, w, h * q, on ? K : [A, green, coral][i % 3], 7),
    ring: (x, y, r, q, {w = 26} = {}) => k.O(x, y, r, null, {stroke: L, sw: w}) + (q > 0 ? P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: A, sw: w, cap: 'round'}) : ''),
    cardOf: (x, y, w, h) => w > 240 ? tab(x, y, w, h, k.CARD, x + 18, 54) : R(x, y, w, h, k.CARD, 12),
  };
}});
