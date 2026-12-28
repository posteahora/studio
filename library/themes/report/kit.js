// The drawing kit of the theme Report: a clear bank statement. Figures stand in a typewriter face, rules divide, the answer sits on a dark
// card with a short warm dash. The hand all restrained themes share: library/_shared/calm/hand.js.
import {hand, facesFrom, blend, glide, part, soft, X, WIDE} from '/library/_shared/calm/hand.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#F2A65A', dark: '#103E34', light: '#DFE9E3', second: '#8FAFA3'};
/** The tracks of the theme's own sets, by their main and second colour. */
const TRACKS = {'#F2A65A#8FAFA3': '#C2D1C9', '#F2A94A#93A9C6': '#C9D5E3', '#BFD943#A3AAA6': '#D2D6D0', '#56B8AB#B3B39E': '#DED5C3', '#F3B08A#BFA0B1': '#E0D0D7', '#FFCF33#ABABA6': '#DEDED8', '#F0C94A#8DB4CC': '#C3D8E6', '#E09A6C#A9AB86': '#D8D8C3', '#7CC0E8#A3A5CF': '#D2D4E8', '#E3B37A#BCA491': '#DED2C7', '#E6D95A#A2B5A3': '#D0DACD', '#F0A3B5#A7B1BA': '#D5DADF'};
const inks = ({main: Q, dark: K, light: G, second: B}) => ({G, K, Q, B, S: blend(K, G, .3), L: TRACKS[`${Q}${B}`.toUpperCase()] ?? blend(G, B, .45), W: blend(G, '#FFFFFF', .6), CARD: K, CK: G, CS: B, CQ: Q, hues: [Q, K, B, blend(K, B, .5)]});
/** How heavy the other faces of the theme are set: headings, small words. */
const WEIGHTS = {'IBM Plex Sans': 500, 'IBM Plex Mono': 400, 'Geist': 400, 'Geist Mono': 400, 'Space Grotesk': 500, 'Space Mono': 400, 'Manrope': 500, 'JetBrains Mono': 400, 'Golos Text': 500, 'PT Mono': 400, 'Hanken Grotesk': 400, 'DM Mono': 400, 'Red Hat Display': 500, 'Red Hat Mono': 400, 'Sora': 300, 'Fira Mono': 400, 'Commissioner': 500, 'Martian Mono': 300, 'Familjen Grotesk': 500, 'Azeret Mono': 300, 'Bricolage Grotesque': 500, 'Sometype Mono': 400};
const FACES = {only: [['Schibsted Grotesk', 600, -.025], ['Spline Sans Mono', 400, -.03]]};

export const {make, brush, piece} = hand({fallback: DEFAULT, inks, faces: facesFrom(FACES, ['Schibsted Grotesk', 'Spline Sans Mono'], WEIGHTS), tools: k => {
  const {T, M, R, P, D, G, K, S, Q, B, L} = k;
  return {
    size: 41, lead: 1.06,
    /** The page ends in a dark field with the line of the account running along it. */
    ground: t => R(0, 0, 360, 640, G) + R(0, 522, 360, 118, K) + k.line(X, 552, X + WIDE, 552, blend(K, G, .25), 1.4) + R(X, 550, WIDE * .2 + 40 * soft(part(t ?? 1, .2, 1.6)), 4, Q),
    // a receipt's edge, for what is torn off: a bill, a coupon, the end
    receipt: (x, y, w, h, f = G) => P(`M${x} ${y}H${x + w}V${y + h}${Array.from({length: Math.round(w / 16)}, (_, i) => `L${x + w - (i + 1) * w / Math.round(w / 16)} ${y + h - (i % 2 ? 0 : 8)}`).join('')}Z`, f),
    panel: (x, y, w, h, {on = false} = {}) => R(x, y, w, h, on ? K : L),
    inkOf: lit => lit ? G : K,
    rule: (x, y, w, q = 1, colour = K) => k.line(x, y, x + w * q, y, colour, 1.2),
    row(x, y, w, h, {n, head, sub, value, q = 1}) {
      const base = y + h / 2 + (sub ? -2 : 9), l = n === undefined ? x : x + 48, room = w - (l - x) - (value ? 98 : 0);
      return k.rule(x, y + 1, w, q) + (n === undefined ? '' : M(x, base, String(n).padStart(2, '0'), 25, S)) + T(l, base, head, 26, K, {fit: room}) + (sub ? M(l, base + 24, sub, 17, S, {fit: room}) : '') + (value ? M(x + w, base, value, 24, K, {a: 'end', fit: 94}) : '');
    },
    title: (t, s, {size = k.size, y = 104, room = WIDE} = {}) => k.in(t, .04, k.head(X, y + size * .78, s, size, K, {room})),
    bar: (x, y, w, h, q, {i = 0, on = false} = {}) => R(x, y, w, h, L) + R(x, y, w * q, h, on ? Q : [K, B][i % 2]),
    col: (x, foot, w, h, q, {on = false} = {}) => R(x, foot - h * q, w, h * q, on ? Q : K),
    cardOf: (x, y, w, h) => R(x, y, w, h, k.CARD) + R(x, y, w * .2, 6, Q),
    ring: (x, y, r, q, {w = 26} = {}) => { const n = 40; return Array.from({length: n}, (_, i) => { const a = i / n * 2 * Math.PI, [s, c] = [Math.sin(a), Math.cos(a)]; return D([[x + s * (r - w / 2), y - c * (r - w / 2)], [x + s * (r + w / 2), y - c * (r + w / 2)]], i < q * n ? K : L, 9); }).join(''); },
  };
}});
