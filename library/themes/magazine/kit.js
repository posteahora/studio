// The drawing kit of the theme Magazine: a page of a quiet magazine. The first row of a heading is upright and the second italic, pictures
// go down to the edge of the page, one mustard dash marks what matters. The hand all restrained themes share: library/_shared/calm/hand.js.
import {hand, facesFrom, blend, part, soft, WIDE, X} from '/library/_shared/calm/hand.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#EDB92E', dark: '#1B2140', light: '#F4F5F8', second: '#6A708A'};
/** The set on dark paper: the letters are the light colour there. */
const NIGHT = ['#4A7A67#A9AAA6'];
const inks = ({main: Q, dark, light, second: S}) => { const [G, K] = NIGHT.includes(`${Q}${S}`.toUpperCase()) ? [dark, light] : [light, dark]; return {G, K, Q, S, B: blend(G, K, .28), L: blend(G, K, .16)}; };
/** How heavy the other faces of the theme are set: headings, small words. */
const WEIGHTS = {'Fraunces': 300, 'Fraunces Italic': 300, 'Cormorant Garamond': 500, 'Cormorant Garamond Italic': 500, 'Playfair Display': 400, 'Playfair Display Italic': 400, 'Instrument Serif': 400, 'Instrument Serif Italic': 400, 'Bodoni Moda': 500, 'Bodoni Moda Italic': 500, 'Libre Caslon Text': 400, 'Libre Caslon Text Italic': 400, 'EB Garamond': 400, 'EB Garamond Italic': 400, 'Source Serif 4': 400, 'Source Serif 4 Italic': 400, 'Lora': 400, 'Lora Italic': 400, 'DM Serif Display': 400, 'DM Serif Display Italic': 400, 'Prata': 400};
const FACES = {only: [['Newsreader', 400, -.025], ['Newsreader Italic', 400, -.01]]};

export const {make, brush, piece} = hand({fallback: DEFAULT, inks, faces: facesFrom(FACES, ['Newsreader', 'Newsreader Italic'], WEIGHTS), tools: k => {
  const {T, M, R, G, K, S, Q, L} = k;
  const head = (x, y, s, size, colour = K, {room = WIDE, most = 2, a = 'start', lead = k.lead, ...o} = {}) => { const w = k.wrap(s, size, room, most); return w.rows.map((r, i) => (i ? M : T)(x, y + i * w.size * lead, r, w.size, colour, {a, fit: room, ...o})).join(''); };
  return {
    size: 43, lead: 1.08, head,
    /** Without a picture the page ends in a field of the accent, so that its foot is not empty. */
    ground: t => R(0, 0, 360, 640, G) + R(0, 640 - 112 * (t === undefined ? 1 : soft(part(t, .1, .8))), 360, 112, Q),
    panel: (x, y, w, h, {on = false} = {}) => on ? R(x, y, w, h, Q) : k.line(x, y + h, x + w, y + h, L) + k.line(x, y, x + w, y, L),
    row(x, y, w, h, {n, head: s, sub, value, on, q = 1}) {
      const l = n === undefined ? x : x + 40, base = y + h / 2 + (sub ? -3 : 10), room = w - (l - x) - (value ? 98 : 0);
      return (n === undefined ? '' : M(x, base + 2, n, 40, Q)) + T(l, base, s, 31, K, {fit: room}) + (sub ? M(l, base + 26, sub, 21, S, {fit: room}) : '') + (value ? M(x + w, base, value, 27, K, {a: 'end', fit: 94}) : '') + k.rule(x, y + h, w, q);
    },
    cardOf: (x, y, w, h) => R(0, y, 360, h + 6, k.CARD) + R(X, y, 44, 5, k.CQ),
    CARD: G, pad: 0,
  };
}});
