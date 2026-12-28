// Gloss: well dressed, in three looks. The drawings are shared (library/_shared/calm), the furniture of a look is made by `bench`
// (craft.js); here are the colours, the faces and what is the look's own:
//
//   atelier   a deep field, one thin line of gold, tall fine letters, a sheet of gold behind the speaker
//   issue     the cover of a fashion magazine: a plain bright field, huge capitals, strips of black and of white
//   vitrine   cards of smoked glass over soft light, wide round corners
import {hands, facesFrom, blend, contrast, glide, mix, part, range, soft} from '/library/_shared/calm/hand.js';
import {bench, craft, firm} from '/library/_shared/calm/craft.js';
import {light} from '/library/_shared/calm/light.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#6E1F36', dark: '#1C1014', light: '#F3EADF', second: '#D9B45A'};
const WEIGHTS = {'Playfair Display': [600, 500], 'Cormorant Garamond': 600, 'Manrope': 500, 'Montserrat': [700, 500]};
const FACES = {atelier: [['Prata', 400, -.03], ['Jost', 400, 0]], issue: [['Big Shoulders', 800, -.005], ['Hanken Grotesk', 600, -.015]], vitrine: [['Red Hat Display', 500, -.03], ['Red Hat Display', 500, -.012]]};
const WHITE = '#FFFFFF';

// ---------------------------------------------------------------- a deep field with gold
function atelier(k) {
  const {R, T, G, K, N, Q, W, second, main} = k;
  const gold = (x, y, w, h) => k.fade(x, y, w, h, [[0, blend(second, WHITE, .24)], [.5, second], [1, blend(second, N, .16)]]);
  const field = () => k.fade(0, 0, 360, 640, [[0, blend(G, WHITE, .05)], [1, blend(G, '#000000', .16)]]);
  const sheet = (x, y, w, h, colour = W) => k.raised(R(x, y, w, h, colour), {y: 5, b: 16, o: .26}) + k.outline(x + 6, y + 6, w - 12, h - 12, k.GOLD, 1, 0);
  const framed = (x, y, w, h, marks, {big} = {}) => { const d = big ? 9 : 5; return k.outline(x + d, y + d, w, h, second, big ? 1.4 : 1.1, 0) + k.clip(x, y, w, h, marks); };
  return {...bench(k, {
    x: 30, a: 'start', size: 41, lead: 1.06, top: 102, rowSize: 26, ground: field,
    slip: (x, y, w, h, {on, plate, card, big}) => plate || card || big ? on ? gold(x, y, w, h) : sheet(x, y, w, h, plate ? k.CARD : W) : on ? gold(x, y, w, h) : R(x + 4, y + h + 2, w - 8, 1, second, 0, .7),
    ink: on => on ? k.on(second) : K, quiet: on => on ? k.on(second) : k.S, photo: framed,
    number: (x, y, n, size, on) => T(x - 8, y + size * .36, n, size * 1.16, on ? k.on(second) : second, {a: 'middle', fit: 36}),
    behind: (y, q) => field() + k.g({y: 420 * (1 - q)}, gold(46, y - 26, 268, 700) + k.outline(56, y - 16, 248, 700, k.on(second) === WHITE ? WHITE : main, 1, 0)),
    edge: [blend(k.light, WHITE, .4), 2.4], label: (x, y, w, h, f) => R(x, y, w, h, f), cut: 'plain', hi: (x, y, w, size, q = 1) => R(x, y + size * .2, w * q, 1.6, second),
    ring: (x, y, r, q, {w = 20} = {}) => k.O(x, y, r, null, {stroke: k.L, sw: 1.4}) + (q > 0 ? k.P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: second, sw: w * .5}) : ''),
    bar: (x, y, w, h, q, {on = false} = {}) => R(x, y + h - 1.4, w, 1.4, k.L) + (q > 0 ? on ? gold(x, y, w * q, h) : R(x, y, w * q, h, blend(G, K, .4)) : ''),
    col: (x, foot, w, h, q, {on = false} = {}) => h * q < 1 ? '' : on ? gold(x, foot - h * q, w, h * q) : R(x, foot - h * q, w, h * q, blend(G, K, .34)),
    arrive: (q, x, y, w, h, marks) => k.g({y: 24 * (1 - q), o: q}, marks), toys: [W, second, blend(main, WHITE, .2), blend(second, N, .3)],
  }), gold, field, framed, sheetOn: sheet};
}

// ---------------------------------------------------------------- the cover of a magazine
function issue(k) {
  const {R, T, M, G, K, Q, N, W} = k, INK = k.on(G);
  const plain = () => R(0, 0, 360, 640, G);
  const strip = (x, y, w, h, dark = true) => R(x, y, w, h, dark ? N : W);
  const barcode = (x, y, w = 62, h = 34) => R(x, y, w, h, W) + range(24).map(i => R(x + 5 + i * (w - 10) / 24, y + 5, [1, 2, 1.4, .8][(i * 7) % 4], h - 10, N)).join('');
  const framed = (x, y, w, h, marks) => k.clip(x, y, w, h, marks);
  return {...bench(k, {
    x: 22, a: 'start', size: 58, lead: .92, top: 94, up: true, rowSize: 33, ground: plain, room: 316,
    slip: (x, y, w, h, {on, plate}) => strip(x, y, w, h, Boolean(on)) + (on ? '' : plate ? R(x, y, 7, h, Q) : ''), ink: on => on ? W : N, quiet: on => on ? W : k.CS, photo: framed,
    number: (x, y, n, size, on) => T(x, y + size * .4, n, size * 1.3, on ? W : Q, {a: 'middle', fit: 34}),
    behind: () => plain(), edge: [W, 3.6], label: (x, y, w, h, f) => R(x, y, w, h, f), cut: 'plain', hi: (x, y, w, size, q = 1) => R(x, y + size * .08, w * q, 5, INK),
    bar: (x, y, w, h, q, {on = false} = {}) => R(x, y, w, h, blend(G, INK, .16)) + R(x, y, w * q, h, on ? INK : W),
    col: (x, foot, w, h, q, {on = false} = {}) => R(x, foot - h * q, w, h * q, on ? N : W),
    ring: (x, y, r, q, {w = 20} = {}) => k.O(x, y, r, null, {stroke: blend(G, INK, .16), sw: w}) + (q > 0 ? k.P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: INK, sw: w, cap: 'butt'}) : ''),
    arrive: (q, x, y, w, h, marks) => k.clip(x - 8, y - 8, (w + 16) * q, h + 16, marks), toys: [W, N, Q, blend(G, WHITE, .5)],
  }), strip, barcode, plain, INK};
}

// ---------------------------------------------------------------- smoked glass
function vitrine(k) {
  const {R, G, K, Q, W, main, second} = k;
  const lamps = (t = 0) => R(0, 0, 360, 640, G) + [[40, 90, 290, main, .85], [330, 250, 250, second, .5], [40, 470, 260, blend(second, main, .5), .6], [310, 640, 270, main, .9]].map(([x, y, r, c, o], i) => k.halo(x + 16 * Math.sin(t * .5 + i * 1.9), y + 14 * Math.cos(t * .4 + i), r, c, o)).join('');
  const rim = (x, y, w, h, r) => k.outline(x + .7, y + .7, w - 1.4, h - 1.4, '#FFFFFF50', 1.3, r) + k.fade(x + r * .7, y + .4, w - r * 1.4, 1.6, [[0, WHITE, 0], [.5, WHITE, .85], [1, WHITE, 0]], {across: true});
  const pane = (x, y, w, h, {on = false, r = 22, o = .3} = {}) => k.raised(R(x, y, w, h, on ? Q : blend(G, WHITE, .16), r, on ? 1 : .55), {y: 5, b: 14, o: .24}) + (on || r > 60 ? '' : k.fade(x + 10, y + 2, w - 20, h * .55, [[0, WHITE, o * .5], [1, WHITE, 0]])) + rim(x, y, w, h, Math.min(r, h / 2));
  const framed = (x, y, w, h, marks, {big} = {}) => { const r = big ? 24 : 16; return k.raised(R(x, y, w, h, G, r), {y: 6, b: 16, o: .34}) + k.clip(x, y, w, h, marks, r) + rim(x, y, w, h, r); };
  return {...bench(k, {
    x: 30, a: 'middle', size: 36, lead: 1.1, top: 104, rowSize: 23, ground: lamps, rad: 20, wide: false,
    slip: (x, y, w, h, {on, plate}) => plate ? k.raised(R(x, y, w, h, k.CARD, 24, .84), {y: 8, b: 18, o: .3}) + k.fade(x + 10, y + 1, w - 20, h * .5, [[0, WHITE, .16], [1, WHITE, 0]]) + rim(x, y, w, h, 24) : pane(x, y, w, h, {on, r: Math.min(20, h / 2)}),
    ink: on => on ? k.on(Q) : K, quiet: on => on ? k.on(Q) : k.S, photo: framed, number: (x, y, n, size, on) => k.O(x, y, size * .54, on ? k.on(Q) : Q) + k.T(x, y + size * .24, n, size * .66, on ? Q : k.on(Q), {a: 'middle', fit: 24}),
    window: y => ({box: [22, y, 316, 604 - y], under: k.raised(R(22, y, 316, 604 - y, G, 28), {y: 8, b: 20, o: .4}), r: 28}),
    behind: (y, q, t = 0) => lamps(t) + k.g({o: q}, k.halo(180, y + 160, 230, second, .5) + pane(50, y - 24, 260, 720, {r: 130, o: .5})),
    edge: [WHITE, 1.4], label: (x, y, w, h, f) => R(x, y, w, h, f, h / 2), hi: (x, y, w, size, q = 1) => R(x, y + size * .2, w * q, 3.4, Q, 2),
    bar: (x, y, w, h, q, {on = false} = {}) => R(x, y, w, h, WHITE, h / 2, .16) + (q > 0 ? R(x, y, Math.max(h, w * q), h, on ? Q : WHITE, h / 2, on ? 1 : .6) : ''),
    col: (x, foot, w, h, q, {on = false} = {}) => R(x, foot - h * q, w, h * q, on ? Q : WHITE, Math.min(9, w / 3), on ? 1 : .42),
    ring: (x, y, r, q, {w = 20} = {}) => k.O(x, y, r, null, {stroke: '#FFFFFF2E', sw: w * .7}) + (q > 0 ? k.P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: Q, sw: w * .7}) : ''),
    arrive: (q, x, y, w, h, marks) => k.g({at: [x + w / 2, y + h], y: 20 * (1 - q), s: .94 + .06 * q, o: Math.min(1, q * 1.6)}, marks), toys: [WHITE, Q, blend(main, WHITE, .3), blend(second, main, .4)],
  }), lamps, pane, framed};
}

const wear = furniture => k => { Object.assign(k, light(k)); Object.assign(k, craft(k)); return furniture(k); };
export const {make, brush, piece, looks} = hands({fallback: DEFAULT, faces: facesFrom(FACES, ['Prata', 'Jost'], WEIGHTS), looks: {
  atelier: {inks: ({main, dark: N, light: l, second}) => { const G = firm(blend, main, l, 6.4), K = l, W = blend(l, WHITE, .4), GOLD = blend(second, N, .1), CQ = firm(blend, main, W, 4.2); return {main, second, light: l, dark: N, N, G, K, Q: second, GOLD, ON: [N, WHITE], BIG: WHITE, S: blend(K, G, .24), B: blend(G, K, .34), W: G, L: blend(G, second, .45), CARD: W, CK: N, CS: blend(N, W, .3), CQ, CP: CQ, CL: blend(W, N, .2), night: true, hues: [second, K, blend(G, K, .42), blend(second, G, .45)]}; }, tools: wear(atelier)},
  issue: {inks: ({main, dark: N, light: l, second}) => { const G = second, W = blend(l, WHITE, .7), K = contrast(N, G) > 4 ? N : WHITE, Q = firm(blend, main, W, 4.4); return {main, second, light: l, dark: N, N, G, K, Q: contrast(Q, G) >= 3 ? Q : N, ON: [W, N], BIG: WHITE, S: blend(K, G, .2), B: W, W, L: blend(G, K, .3), CARD: W, CK: N, CS: blend(N, W, .28), CQ: Q, CP: Q, CL: blend(W, N, .2), hues: [N, W, blend(G, N, .45), blend(G, WHITE, .5)]}; }, tools: wear(issue)},
  vitrine: {inks: ({main, dark, light: l, second}) => { const G = blend(dark, main, .22), K = blend(l, WHITE, .6), CARD = blend(dark, main, .1); return {main, second, light: l, dark, N: dark, G, K, Q: second, ON: [dark, WHITE], BIG: WHITE, S: blend(K, G, .2), B: blend(G, WHITE, .4), W: blend(G, WHITE, .16), L: blend(G, WHITE, .24), CARD, CK: K, CS: blend(K, CARD, .24), CQ: second, CP: second, CL: blend(CARD, WHITE, .24), night: true, hues: [second, WHITE, blend(main, WHITE, .4), blend(G, WHITE, .35)]}; }, tools: wear(vitrine)},
}});
