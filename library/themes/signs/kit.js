// The drawing kit of the theme Signs: the shot or a picture goes to every edge and one sign lies on it, straight, with an arrow where to go.
// Without a picture the sign is the whole frame. The hand all restrained themes share: library/_shared/calm/hand.js.
import {hand, facesFrom, blend, contrast, glide, part, soft, FOOT} from '/library/_shared/calm/hand.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#FFC72E', dark: '#15181B', light: '#F5F6F6', second: '#15181B'};
// the sign is `main`, what is written on it `second`
const inks = ({main: G, dark, light: W, second: K}) => { const N = contrast(dark, G) > 2.2 ? dark : blend(G, '#000000', .6); return {G, K, W, N, Q: K, S: blend(K, G, .22), B: blend(G, K, .45), L: blend(G, K, .2), CARD: G, CQ: K, hues: [K, W, blend(G, K, .5), blend(G, K, .28)]}; };
/** How heavy the other faces of the theme are set: headings, small words. */
const WEIGHTS = {'B612': [700, 400], 'Signika': [600, 400], 'Fira Sans': [600, 400], 'PT Sans': [700, 400], 'Atkinson Hyperlegible': [700, 400], 'Barlow': [600, 400], 'Work Sans': [600, 400], 'Archivo': [600, 400], 'Public Sans': [600, 400], 'Golos Text': [600, 400], 'DM Sans': [600, 400]};
const FACES = {only: [['Overpass', 800, -.02], ['Overpass', 500, -.005]]};
const TURN = {right: 0, up: -90, left: 180, down: 90, away: -45};

export const {make, brush, piece} = hand({fallback: DEFAULT, inks, faces: facesFrom(FACES, ['Overpass', 'Overpass'], WEIGHTS), tools: k => {
  const {T, M, R, g, photo, G, K} = k;
  const arrow = (x, y, s, c = K, way = 'right') => g({x, y, s, turn: TURN[way] ?? way}, k.P('M-16 0H15M2 -14L16 0L2 14', null, {stroke: c, sw: 6.4}));
  /** A sign on the picture: an arrow and a line or two. */
  const plate = (x, y, w, h, s, {sub, way = 'right', size = 29, f = G, c = f === G ? K : k.on(f)} = {}) => { const r = k.wrap(s, size, w - 104, sub ? 1 : 2), n = r.rows.length; return R(x, y, w, h, f) + arrow(x + 42, y + h / 2, 1.15, c, way) + r.rows.map((z, i) => T(x + 86, y + h / 2 + (sub ? -4 : r.size * .35 - (n - 1) * r.size * .56) + i * r.size * 1.12, z, r.size, c, {fit: w - 102})).join('') + (sub ? M(x + 86, y + h / 2 + 23, sub, 20, c, {fit: w - 102}) : ''); };
  const strip = t => R(0, 524, 360, 116, k.N) + arrow(-30 + 90 * glide(part(t ?? 9, .1, .9)), 562, 1.1, k.on(k.N) === K ? K : contrast(G, k.N) >= 3 ? G : k.W);
  return {
    size: 37, lead: 1.1, arrow, sign_: plate, pad: 20,
    ground: t => R(0, 0, 360, 640, G) + strip(t),
    page(t, {title = '', photo: i = null, share = .4, size = k.size, need} = {}) {
      const y0 = title ? 110 + k.tall(title, size) + 14 : 112, foot = i === null ? FOOT : Math.min(FOOT, need ? y0 + need : 640 * (1 - share) - 4), q = glide(part(t, .05, .5));
      return {m: (i === null ? k.ground(t) : photo(i, 0, 0, 360, 640, 1.08 - .08 * soft(part(t, 0, 3.4))) + k.clip(0, 0, 360, 84 + (foot + 14 - 84) * q, R(12, 84, 300, foot + 14 - 84, G))) + (title ? k.title(t, title, {size, y: 110}) : ''), x: 28, y: y0, w: 268, h: foot - y0, ax: 28, a: 'start'};
    },
    title: (t, s, {size = k.size, y = 110, room = 268} = {}) => k.in(t, .06, k.head(28, y + size * .78, s, size, K, {room})),
    // the speaker stays in the whole frame when there are few words; the sign takes the upper part and the head moves under it
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const y = 640 * (1 - share), q = glide(part(t, 0, .6)), y0 = title ? 110 + k.tall(title, size) + 12 : 112;
      return {m: R(0, 0, 360, 640, G) + k.window(0, y * q, 360, 640 - y * q, q) + (title ? k.title(Math.max(0, t - .3), title, {size}) : ''), x: 28, y: y0, w: 268, h: y - 16 - y0, ax: 28, a: 'start', win: [0, y, 360, 640 - y]};
    },
    tall: (s, size, room = 268, most = 2) => { const w = k.wrap(s, size, room, most); return w.rows.length * w.size * k.lead; },
    panel: (x, y, w, h, {on = false} = {}) => R(x, y, w, h, on ? K : k.L),
    inkOf: lit => lit ? k.on(K) : K,
    rule: (x, y, w, q = 1, colour = K) => k.line(x, y, x + w * q, y, colour, 2),
    row(x, y, w, h, {n, head, sub, value, q = 1}) {
      const base = y + h / 2 + (sub ? -2 : 10), l = x + (n === undefined ? 0 : 50), room = w - (l - x) - (value ? 94 : 0);
      return (n === undefined ? '' : R(x, base - 28, 36, 36, K) + T(x + 18, base - 1, n, 24, G, {a: 'middle'})) + T(l, base, head, 27, K, {fit: room}) + (sub ? M(l, base + 24, sub, 19, K, {fit: room}) : '') + (value ? T(x + w, base, value, 25, K, {a: 'end', fit: 90}) : '') + k.rule(x, y + h, w, q);
    },
    tag(x, y, s, size = 18, {f = K, c, a = 'start', room = 268} = {}) { const z = k.sized(s, size, room - size * 1.2, k.small), w = k.wide(s, z, k.small) + size * 1.3, l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x; return R(l, y - size * 1.16, w, size * 1.68, f) + M(l + w / 2, y, s, z, c ?? (f === K ? G : k.on(f)), {a: 'middle', fit: w}); },
    bar: (x, y, w, h, q, {on = false} = {}) => R(x, y, w, h, k.L) + R(x, y, w * q, h, on ? K : k.B),
    col: (x, foot, w, h, q, {on = false} = {}) => R(x, foot - h * q, w, h * q, on ? K : k.B),
    stroke: 3.4,
  };
}});
