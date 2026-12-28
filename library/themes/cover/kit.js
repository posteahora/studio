// The drawing kit of the theme Cover: a quiet field, thin letters and one circle on a screen. The circle holds the picture, the speaker or
// the figure. The hand all restrained themes share: library/_shared/calm/hand.js.
import {hand, facesFrom, blend, glide, part, soft, clamp, FOOT, TOP} from '/library/_shared/calm/hand.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#DDAE62', dark: '#2A3944', light: '#D8E0E1', second: '#5D6E78'};
/** The pale circle of the theme's own sets, by their main and second colour; and the sets on a dark field. */
const PALE = {'#DDAE62#5D6E78': '#C6D1D3', '#C98562#6F5E55': '#DACFBF', '#8FA97F#586658': '#CBD5C4', '#A99AD0#625E78': '#D2CFDE', '#E3A196#725E65': '#E1D1CF', '#FFFFFF#5A5F62': '#C9CBCD', '#3E93A6#486670': '#BBD1D6', '#E8D35A#66685E': '#D7D9CF', '#9A9B4C#65664C': '#D5D5C1', '#8E5A80#6F5E69': '#D3CBD1', '#F0B48C#4B627A': '#BFD2E0', '#E0B46E#A7B0B8': '#2F3B49'}, NIGHT = ['#E0B46E#A7B0B8'];
const inks = ({main: Q, dark, light, second: S}) => { const id = `${Q}${S}`.toUpperCase(), [G, K] = NIGHT.includes(id) ? [dark, light] : [light, dark], L = PALE[id] ?? blend(G, S, .16); return {G, K, Q, S, L, B: blend(G, S, .45), hues: [Q, S, blend(G, S, .45), blend(G, Q, .5)]}; };
/** How heavy the other faces of the theme are set: headings, small words. */
const WEIGHTS = {'Josefin Sans': [300, 400], 'Poppins': [300, 400], 'Montserrat': [300, 400], 'Urbanist': [300, 400], 'Raleway': [300, 400], 'Tenor Sans': [400, 400], 'Questrial': [400, 400], 'Didact Gothic': [400, 400], 'Outfit': [300, 300], 'Red Hat Display': [300, 400], 'Afacad': [400, 400]};
const FACES = {only: [['Jost', 400, -.01], ['Jost', 400]]};

export const {make, brush, piece} = hand({fallback: DEFAULT, inks, faces: facesFrom(FACES, ['Jost', 'Jost'], WEIGHTS), tools: k => {
  const {T, M, R, O, P, clip, photo, G, K, S, Q, L} = k, X = 30, W = 300;
  const field = () => R(0, 0, 360, 640, G), hoop = (x, y, r, q = 1, c = Q) => O(x, y, r, null, {stroke: Q, sw: 1.8}) + (q > 0 ? k.slice(x, y, r, 0, q, c) : '');
  return {
    size: 38, lead: 1.13, hoop, field, pad: 0,
    ground: t => field() + O(180, 660, 172 * (t === undefined ? 1 : glide(part(t, 0, .9))), L),
    title: (t, s, {size = k.size, y = TOP, room = W} = {}) => k.in(t, .04, k.head(X, y + size * .78, s, size, K, {room})),
    page(t, {title = '', photo: i = null, share = .4, size = k.size} = {}) {
      const y0 = title ? TOP + k.tall(title, size, W) + 14 : TOP, top = 640 * (1 - share), r = 174 * glide(part(t, .05, .8));
      return {m: (i === null ? k.ground(t) : field() + k.round(180, top + 174, r, photo(i, 6, top, 348, 348, 1.08 - .08 * soft(part(t, 0, 3))))) + (title ? k.title(t, title, {size}) : ''), x: X, y: y0, w: W, h: Math.min(FOOT, i === null ? FOOT : top - 14) - y0, ax: X, a: 'start'};
    },
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const top = 640 * (1 - share), q = glide(part(t, 0, .7)), r = 380 - 206 * q, cy = 320 + (top + 174 - 320) * q, w = 360 - 12 * q, y0 = title ? TOP + k.tall(title, size, W) + 12 : TOP;
      return {m: field() + k.round(180, cy, r, k.window(6, top, 348, 400, q)) + (title ? k.title(Math.max(0, t - .3), title, {size}) : ''), x: X, y: y0, w: W, h: top - 14 - y0, ax: X, a: 'start', win: [6, top, w, 640 - top]};
    },
    shown: (t, a, i, x, y, w, h) => { const q = glide(part(t, a, .8)); return q <= 0 ? '' : k.g({o: q}, clip(x, y, w, h, photo(i, x, y, w, h, 1.1 - .1 * q))); },
    panel: (x, y, w, h, {on = false} = {}) => on ? R(x, y, w, h, K) : k.line(x, y + h, x + w, y + h, k.blend(G, S, .4), 1.2),
    inkOf: lit => lit ? G : K,
    rule: (x, y, w, q = 1, colour = k.blend(G, S, .4)) => k.line(x, y, x + w * q, y, colour, 1.2),
    row(x, y, w, h, {n, head, sub, value, of = 4, q = 1}) {
      const base = y + h / 2 + (sub ? -3 : 10), l = x + (n === undefined ? 0 : 52), room = w - (l - x) - (value ? 94 : 0);
      return (n === undefined ? '' : hoop(x + 16, base - 9, 15, clamp(n / of) * q)) + T(l, base, head, 30, K, {fit: room}) + (sub ? M(l, base + 25, sub, 21, S, {fit: room}) : '') + (value ? T(x + w, base, value, 25, S, {a: 'end', fit: 90}) : '');
    },
    tag(x, y, s, size = 18, {f = Q, c, a = 'start', room = W} = {}) { const z = k.sized(s, size, room - size * 1.6, k.small), w = k.wide(s, z, k.small) + size * 1.5, l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x; return R(l, y - size * 1.12, w, size * 1.62, f, size) + M(l + w / 2, y, s, z, c ?? k.on(f), {a: 'middle', fit: w}); },
    hi: (x, y, w, size, q = 1) => O(x + w + 14, y - size * .1, 6 * q, Q),
    bar: (x, y, w, h, q, {on = false} = {}) => k.line(x, y + h / 2, x + w, y + h / 2, k.blend(G, S, .4), 1.6) + (w < 90 ? k.line(x, y + h / 2, x + w * q, y + h / 2, Q, 4) : k.line(x, y + h / 2, x + w * q, y + h / 2, K, 2.4) + O(x + w * q, y + h / 2, Math.min(9, h * .5 + 2), on ? Q : K)),
    col: (x, foot, w, h, q, {on = false} = {}) => R(x + w * .2, foot - h * q, w * .6, h * q, on ? Q : k.blend(G, S, .55)),
    ring: (x, y, r, q) => O(x, y, r + 14, k.blend(G, S, .16)) + k.slice(x, y, r + 14, 0, q, Q),
    cardOf: (x, y, w, h) => R(0, y, 360, h + 6, k.CARD) + O(330, y, 8, k.CQ),
    CARD: G,
  };
}});
