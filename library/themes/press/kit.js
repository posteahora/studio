// Newsprint: fresh from the press, in three looks. The drawings are shared (library/_shared/calm), paper and dots come from craft.js; here are
// the colours, the faces and the furniture of each look:
//
//   front      a front page on salmon paper: a heading between rules, a large picture, columns
//   dots       a poster in two inks: large dots of a print, tall narrow letters
//   cuttings   cut articles on a desk, a marker over the word that matters, circles and notes by pen
import {hands, facesFrom, blend, contrast, glide, hash, part, range} from '/library/_shared/calm/hand.js';
import {bench, craft, firm} from '/library/_shared/calm/craft.js';
import {light} from '/library/_shared/calm/light.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#2348B0', dark: '#17161B', light: '#F5E3D6', second: '#F2A99B'};
const WEIGHTS = {'Playfair Display': 800, 'PT Serif': 400, 'Oswald': [600, 400]};
const FACES = {front: [['DM Serif Display', 400, -.01], ['Source Serif 4', 500, 0]], dots: [['League Gothic', 400, .008], ['Archivo', 600, -.005]], cuttings: [['Libre Caslon Text', 700, -.02], ['Source Serif 4', 500, 0]]};
const WHITE = '#FFFFFF';

/** Lines of small print that are not there to be read. */
const print = (k, x, y, w, n, colour, step = 7, seed = 0) => range(n).map(i => k.R(x, y + i * step, w * (i === n - 1 ? .55 : .94 + .06 * hash(seed + i)), 2.2, colour, 0, .5)).join('');

// ---------------------------------------------------------------- a front page
function front(k) {
  const {R, T, M, G, K, Q, second} = k, columns = (y, n = 6, x, w = 100) => x !== undefined ? print(k, x, y, w, n, k.S, 8, 3) : range(3).map(i => print(k, 22 + i * 108, y, 100, n, k.S, 8, i * 9)).join('') + range(2).map(i => R(126 + i * 108, y - 2, .8, n * 8, k.S, 0, .5)).join('');
  const page = () => k.kept(`front ${G} ${K}`, () => R(0, 0, 360, 640, G) + k.specks(380, K, {o: .12, big: 1}) + R(22, 78, 316, 3.2, K) + R(22, 84, 316, 1, K) + print(k, 22, 42, 100, 4, k.S, 7) + print(k, 238, 42, 100, 4, k.S, 7, 4) + R(150, 40, 60, 24, Q));
  const plain = (x, y, w, h, marks) => k.clip(x, y, w, h, marks) + k.outline(x, y, w, h, K, 1.2, 0);
  return {...bench(k, {
    x: 22, a: 'start', size: 41, lead: 1.02, top: 98, rowSize: 26, window: y => ({box: [124, y, 214, 612 - y], under: columns(y + 4, Math.floor((604 - y) / 8), 22, 90) + k.outline(124, y, 214, 612 - y, K, 1.2, 0)}), ground: page,
    slip: (x, y, w, h, {on, plate, card}) => plate ? R(x, y, w, h, k.CARD) + R(x, y, w, 3.4, K) + R(x, y + 6, w, 1, K) : on ? R(x, y, w, h, Q) : card ? R(x, y, w, h, k.W) + k.outline(x, y, w, h, K, 1, 0) : R(x + 4, y + h + 2, w - 8, 1, K, 0, .8),
    ink: on => on ? k.on(Q) : K, quiet: on => on ? k.on(Q) : k.S,
    photo: (x, y, w, h, marks, {big} = {}) => big ? plain(x, y, w, h - 22, marks) + print(k, x, y + h - 15, w * .7, 2, k.S, 7) : plain(x, y, w, h, marks),
    number: (x, y, n, size, on) => T(x - 10, y + size * .4, n, size * 1.25, on ? k.on(Q) : Q, {a: 'middle', fit: 36}), rad: 0,
    label: (x, y, w, h, f) => R(x, y, w, h, f), hi: (x, y, w, size, q = 1) => R(x - 3, y - size * .28, (w + 6) * q, size * .42, second, 0, .85), cut: 'plain',
    arrive: (q, x, y, w, h, marks) => k.clip(0, y - 8 + (h + 16) * (1 - q), 360, (h + 16) * q, marks), toys: [k.W, K, Q, second],
  }), columns, plain};
}

// ---------------------------------------------------------------- a poster of printed dots
function dots(k) {
  const {R, T, G, K, Q, N, second} = k, seen = t => .06 * Math.sin(t * .8);
  const field = t => R(0, 0, 360, 640, G) + k.print(0, 480, 360, 160, Q, (u, v) => v * 1.3 - .06 + .1 * Math.sin(u * 3 + .6), {pitch: 15}) + k.print(0, 0, 360, 90, Q, (u, v) => .6 - v * .8, {pitch: 15});
  const box = (x, y, w, h, colour, shift = Q) => R(x + 6, y + 6, w, h, shift) + R(x, y, w, h, colour);
  const framed = (x, y, w, h, marks, {big} = {}) => R(x + (big ? 8 : 5), y + (big ? 8 : 5), w, h, N) + k.clip(x, y, w, h, marks);
  return {...bench(k, {
    a: 'middle', size: 62, lead: .92, top: 96, up: true, slipped: true, rowSize: 33, ground: field,
    slip: (x, y, w, h, {on, big, plate}) => box(x, y, w, h, on ? N : k.W, big || plate ? N : blend(N, G, .0)),
    ink: on => on ? k.W : N, quiet: on => on ? k.W : k.CS, photo: framed,
    number: (x, y, n, size, on) => T(x, y + size * .42, n, size * 1.3, on ? second : Q, {a: 'middle', fit: 34}),
    behind: (y, q) => R(0, 0, 360, 640, G) + k.print(0, y - 24, 360, 664 - y, Q, (u, v) => { const down = v * (664 - y) - 24; return q * Math.min(1.5, 1.5 - (Math.hypot((u - .5) * 360, Math.min(0, down - 200)) - 178) / 46); }, {pitch: 13}),
    edge: [k.W, 4], label: (x, y, w, h, f) => R(x + 4, y + 4, w, h, f === N ? Q : N) + R(x, y, w, h, f), cut: 'plain',
    hi: (x, y, w, size, q = 1) => R(x, y + size * .1, w * q, 5, second),
    bar: (x, y, w, h, q, {on = false} = {}) => R(x, y, w, h, k.W) + (on ? R(x, y, w * q, h, Q) : k.clip(x, y, w * q, h, R(x, y, w, h, second) + k.print(x, y, w, h, Q, () => .5, {pitch: 6}))),
    col: (x, foot, w, h, q, {on = false} = {}) => h * q < 2 ? '' : R(x + 4, foot - h * q + 4, w, h * q - 4, N) + (on ? R(x, foot - h * q, w, h * q, Q) : R(x, foot - h * q, w, h * q, k.W) + k.print(x, foot - h * q, w, h * q, Q, () => .52, {pitch: 6})),
    arrive: (q, x, y, w, h, marks) => k.g({x: -380 * (1 - q)}, marks), toys: [k.W, Q, N, second],
  }), field, box, framed};
}

// ---------------------------------------------------------------- cuttings on a desk
function cuttings(k) {
  const {R, P, T, G, N, second, W, ink: Q} = k, NOTE = 'Caveat';
  const desk = () => k.kept(`cuttings ${G}`, () => R(0, 0, 360, 640, G) + k.halo(180, 260, 420, blend(G, WHITE, .16), .7) + k.specks(300, WHITE, {o: .12, big: 1}) + [[-70, -30, 170, 120, -9], [276, -20, 150, 116, 8], [-60, 560, 180, 130, 7], [244, 574, 170, 110, -6]].map(([x, y, w, h, turn], i) => k.sheetOf(x, y, w, h, blend(W, G, .16), {seed: i + 3, cut: 'snip', turn, shade: .3}) + k.g({at: [x + w / 2, y + h / 2], turn}, print(k, x + 12, y + 14, w - 24, 14, N, 7, i))).join(''));
  const article = (x, y, w, h, i = 0, turn = 0, colour = W) => k.sheetOf(x, y, w, h, colour, {seed: i + 8, cut: 'snip', turn, shade: .36});
  const marked = (x, y, w, size, q = 1) => P(`M${x - 4} ${y - size * .72}L${x - 4 + (w + 8) * q} ${y - size * .78}L${x - 2 + (w + 8) * q} ${y + size * .14}L${x - 5} ${y + size * .2}Z`, second, {o: .85});
  return {...bench(k, {
    a: 'middle', size: 34, lead: 1.2, top: 104, slipped: true, rowSize: 21, ground: desk,
    slip: (x, y, w, h, {i = 0, on, big, plate}) => article(x, y, w, h, i, big || plate ? 0 : (hash(i + 3) - .5) * 1.4) + (on ? R(x + 6, y + 6, w - 12, h - 12, second, 0, .8) : ''),
    ink: () => N, quiet: () => k.CS,
    photo: (x, y, w, h, marks, {i = 0, big} = {}) => k.piece(x, y, w, h, marks, {seed: i + 17, cut: 'snip', turn: big ? .7 : (hash(i + 4) - .5) * 5, rim: big ? 7 : 4, edge: W, shade: .4}),
    number: (x, y, n, size) => k.words(k.small, x, y + size * .34, n, size * 1.25, Q, {a: 'middle', fit: 34, font: NOTE, weight: 700}) + k.loop(x, y, 17, 17, Q, 1, 2, n),
    behind: (y, q) => desk() + k.g({y: 460 * (1 - q)}, article(26, y + 40, 308, 520, 3, -2.4) + k.g({at: [180, y + 260], turn: -2.4}, range(2).map(i => print(k, 42 + i * 146, y + 62, 130, 60, N, 8, i)).join(''))),
    edge: [WHITE, 5], cut: 'snip', hi: marked, strikeInk: Q, toys: [W, second, Q, blend(W, G, .3)],
    ring: (x, y, r, q, {w = 20} = {}) => k.O(x, y, r, null, {stroke: k.L, sw: w}) + (q > 0 ? k.P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: second, sw: w}) + k.P(k.arc(x, y, r + w / 2 + 3, 0, Math.min(.9999, q)), null, {stroke: Q, sw: 2}) : ''),
  }), desk, article, marked, note: (x, y, s, size, colour = Q, o = {}) => k.words(k.small, x, y, s, size, colour, {font: NOTE, weight: 700, ...o})};
}

const wear = furniture => k => { Object.assign(k, light(k)); Object.assign(k, craft(k)); return furniture(k); };
export const {make, brush, piece, looks} = hands({fallback: DEFAULT, faces: facesFrom(FACES, ['DM Serif Display', 'Source Serif 4'], WEIGHTS), looks: {
  front: {inks: ({main, dark: N, light: G, second}) => { const Q = firm(blend, main, G, 4.5); return {main, second, light: G, dark: N, N, G, K: N, Q, ON: [G, N], BIG: WHITE, S: blend(N, G, .28), B: blend(N, G, .5), W: blend(G, WHITE, .6), L: blend(G, N, .18), CARD: blend(G, WHITE, .35), CK: N, CS: blend(N, G, .3), CQ: Q, CP: Q, CL: blend(G, N, .25), hues: [Q, N, second, blend(N, G, .5)]}; }, tools: wear(front)},
  dots: {inks: ({main, dark: N, light: l, second}) => { const G = blend(second, l, .3), Q = firm(blend, main, WHITE, 4), W = blend(l, WHITE, .6); return {main, second, light: l, dark: N, N, G, K: N, Q, ON: [WHITE, N], BIG: WHITE, S: blend(N, G, .12), B: blend(Q, G, .4), W, L: blend(G, N, .16), CARD: W, CK: N, CS: blend(N, W, .24), CQ: Q, CP: Q, CL: blend(W, N, .2), hues: [Q, N, W, second]}; }, tools: wear(dots)},
  cuttings: {inks: ({main, dark: N, light: l, second}) => { // the marker is the accent, the pen writes on paper only
    const G = blend(blend(main, N, .55), '#000000', .1), W = blend(l, WHITE, .62), ink = firm(blend, main, W, 4.5), Q = second; return {main, second, light: l, dark: N, N, G, K: W, Q, ink, ON: [N, WHITE], BIG: WHITE, S: blend(W, G, .24), B: blend(W, G, .5), W, L: blend(W, N, .16), CARD: W, CK: N, CS: blend(N, W, .3), CQ: ink, CP: ink, CL: blend(W, N, .25), hues: [second, W, blend(second, G, .5), blend(W, G, .5)]}; }, tools: wear(cuttings)},
}});
