// Historical: stories from the archive, in three looks. The drawings are shared (library/_shared/calm), paper and the pen come from craft.js;
// here are the colours, the faces and the furniture of each look:
//
//   chapter   a film about the past: a deep ground in a thin frame, torn paper, tall narrow capitals, Roman numerals
//   file      a folder of the archive: typed sheets, a paper clip, a stamp
//   map       an old map: a coast in thin lines, a dotted way, names in double frames
import {hands, facesFrom, blend, contrast, hash, range, PI} from '/library/_shared/calm/hand.js';
import {bench, craft, firm} from '/library/_shared/calm/craft.js';
import {light} from '/library/_shared/calm/light.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#8E5B2B', dark: '#1D2A3A', light: '#EFE3CB', second: '#C9A35B'};
const WEIGHTS = {'PT Mono': 400, 'PT Serif': 400, 'Playfair Display': [700, 500]};
const FACES = {chapter: [['Oswald', 500, .02], ['Source Serif 4', 500, 0]], file: [['Special Elite', 400, 0], ['Courier Prime', 700, -.02]], map: [['Cinzel', 600, .01], ['Alegreya', 500, 0]]};
const WHITE = '#FFFFFF', ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
/** Paper that has lain for a century: browner towards its edges. */
const aged = (k, x, y, w, h) => k.fade(x, y, w, h, [[0, k.brown, .2], [.18, k.brown, 0], [.82, k.brown, 0], [1, k.brown, .22]]) + k.fade(x, y, w, h, [[0, k.brown, .18], [.14, k.brown, 0], [.86, k.brown, 0], [1, k.brown, .18]], {across: true});

// ---------------------------------------------------------------- chapters of a film
function chapter(k) {
  const {R, T, G, K, Q, N, second, W} = k;
  const ground = () => k.kept(`chapter ${G} ${second}`, () => R(0, 0, 360, 640, G) + k.halo(180, 230, 380, blend(G, WHITE, .16), .7) + k.specks(260, WHITE, {o: .12, big: 1}) + k.outline(13, 13, 334, 614, second, 1.1, 0) + k.outline(18, 18, 324, 604, second, .6, 0));
  const paper = (x, y, w, h, i = 0, turn = 0) => k.sheetOf(x, y, w, h, W, {seed: i + 4, rough: 3.2, turn, shade: .5}) + k.g({at: [x + w / 2, y + h / 2], turn}, k.clip(x + 3, y + 3, w - 6, h - 6, aged(k, x, y, w, h)));
  return {...bench(k, {
    a: 'middle', size: 36, lead: 1.14, top: 104, up: true, rowSize: 21, ground,
    slip: (x, y, w, h, {i = 0, on, plate}) => on ? k.sheetOf(x, y, w, h, Q, {seed: i + 4, rough: 3, shade: .5}) : paper(x, y, w, h, i, plate ? 0 : (hash(i + 2) - .5) * .8),
    ink: on => on ? k.on(Q) : N, quiet: on => on ? k.on(Q) : k.CS,
    photo: (x, y, w, h, marks, {i = 0, big} = {}) => k.piece(x, y, w, h, marks, {seed: i + 9, turn: big ? .5 : (hash(i + 2) - .5) * 3, rough: big ? 4 : 2.6, rim: big ? 6 : 4, edge: W, shade: .55}),
    number: (x, y, n, size, on) => T(x, y + size * .32, ROMAN[n] ?? n, size * .8, on ? k.on(Q) : k.CP, {a: 'middle', fit: 38}),
    behind: (y, q) => ground() + k.g({o: q}, k.halo(180, y + 170, 250, second, .55)) + k.g({y: 300 * (1 - q)}, k.sheetOf(-20, 560, 400, 110, W, {seed: 21, rough: 6, turn: -2, shade: .5})),
    edge: [W, 3], hi: (x, y, w, size, q = 1) => R(x + w * (1 - q) / 2, y + size * .2, w * q, 1.2, second), before: (y, q) => k.g({y: 200 * (1 - q)}, k.sheetOf(-20, 588, 400, 90, W, {seed: 33, rough: 6, turn: 1.4, shade: .5})),
    arrive: (q, x, y, w, h, marks) => k.g({o: q, y: 34 * (1 - q)}, marks), toys: [W, second, Q, blend(G, WHITE, .2)],
  }), paper, roman: n => ROMAN[n] ?? String(n)};
}

// ---------------------------------------------------------------- a folder
function file(k) {
  const {R, P, T, M, G, K, Q, N, second, W} = k, fold = k.folder;
  const ground = () => k.kept(`file ${G} ${fold}`, () => R(0, 0, 360, 640, blend(fold, N, .55)) + k.raised(P('M14 44L14 22Q14 14 22 14L128 14Q135 14 138 20L148 40L338 40Q346 40 346 48L346 626L14 626Z', blend(fold, N, .1)), {y: 4, b: 12, o: .4}) + k.raised(R(24, 58, 312, 556, G, 2), {y: 2, b: 7, o: .3}) + k.clip(24, 58, 312, 556, k.specks(300, k.brown, {o: .2, big: 1.1}) + aged(k, 24, 58, 312, 556)) + M(32, 34, 'No. 1887', 13, N));
  /** A paper clip at x, y. */
  const pin = (x, y, s = 1) => k.g({at: [x, y], turn: 8, s}, P(`M${x - 5} ${y + 16}L${x - 5} ${y - 10}Q${x - 5} ${y - 17} ${x + 1} ${y - 17}Q${x + 7} ${y - 17} ${x + 7} ${y - 10}L${x + 7} ${y + 20}Q${x + 7} ${y + 25} ${x + 2.5} ${y + 25}Q${x - 2} ${y + 25} ${x - 2} ${y + 20}L${x - 2} ${y - 6}`, null, {stroke: blend(N, W, .45), sw: 2}));
  /** A stamp: letters in a frame, worn where the ink did not reach. */
  const stamp = (x, y, s, size = 24, {turn = -8, c = Q} = {}) => { const w = k.wideOf(s.toUpperCase(), size, k.big) + size; return k.g({at: [x, y], turn, o: .86}, k.outline(x - w / 2, y - size * .82, w, size * 1.64, c, 2.6, 3) + k.outline(x - w / 2 + 4, y - size * .82 + 4, w - 8, size * 1.64 - 8, c, .8, 2) + k.words(k.big, x, y + size * .3, s.toUpperCase(), size, c, {a: 'middle', fit: w})); };
  const pinned = (x, y, w, h, marks, {i = 0, big, turn = big ? 1 : (hash(i + 4) - .5) * 5} = {}) => { const e = big ? 7 : 3.4; return k.g({at: [x + w / 2, y + h / 2], turn}, k.raised(R(x, y, w, h, W, 1), {y: 2, b: 7, o: .34}) + k.clip(x + e, y + e, w - 2 * e, h - 2 * e, marks)) + (big || w > 110 ? pin(x + w * .2, y, big ? 1.25 : .9) : ''); };
  return {...bench(k, {
    x: 38, a: 'start', size: 33, lead: 1.1, top: 92, rowSize: 22, ground,
    slip: (x, y, w, h, {i = 0, on, plate, card}) => plate ? k.sheetOf(x, y, w, h, W, {seed: i, cut: 'plain', shade: .34}) + pin(x + w - 28, y, .9) : on ? R(x, y, w, h, Q, 1) : card ? k.sheetOf(x, y, w, h, blend(W, G, .3), {seed: i, cut: 'plain', turn: (hash(i + 1) - .5), shade: .2}) : R(x + 4, y + h + 2, w - 8, 1, K, 0, .5),
    ink: on => on ? k.on(Q) : K, quiet: on => on ? k.on(Q) : k.S, photo: pinned,
    number: (x, y, n, size, on) => T(x, y + size * .34, `${n}.`, size * .96, on ? k.on(Q) : Q, {a: 'middle', fit: 36}),
    behind: (y, q) => ground() + k.g({x: 380 * (1 - q)}, pinned(38, y + 6, 284, 330, R(38, y, 300, 340, blend(second, W, .3)) + range(9).map(i => R(38, y + 20 + i * 38, 300, 1, N, 0, .3)).join(''), {big: true, turn: -2})),
    edge: [WHITE, 3.6], cut: 'plain', label: (x, y, w, h, f) => R(x, y, w, h, f, 2), hi: (x, y, w, size, q = 1) => R(x, y + size * .16, w * q, 1.6, Q) + R(x, y + size * .16 + 4, w * q, 1.6, Q),
    bar: (x, y, w, h, q, {on = false} = {}) => k.outline(x, y, w, h, K, 1, 0) + (q > 0 ? R(x + 2, y + 2, (w - 4) * q, h - 4, on ? Q : blend(K, G, .35)) : ''),
    toys: [W, second, Q, fold],
  }), pin, stamp, pinned};
}

// ---------------------------------------------------------------- an old map
function map(k) {
  const {R, P, T, G, K, Q, N, second, W} = k;
  /** A coast, and the lines of the sea that repeat it further and further out. */
  const coast = far => `M-20 ${552 + far}${range(16).map(i => { const x = i * 26, y = 556 + 16 * Math.sin(i * .9 + 1) + 11 * Math.sin(i * 2.1) + (i > 9 ? -(i - 9) * 9 : 0) + far * (1 - .03 * i); return `L${x} ${y.toFixed(1)}`; }).join('')}`;
  const sheet = () => k.kept(`map ${G} ${K}`, () => R(0, 0, 360, 640, G) + range(5).map(i => R(0, 90 + i * 120, 360, .6, K, 0, .2) + R(30 + i * 76, 0, .6, 640, K, 0, .2)).join('') + P(`${coast(0)}L400 700L-20 700Z`, k.shore) + range(5).map(i => P(coast(-i * 7), null, {stroke: K, sw: i ? .7 : 1.6, o: i ? .5 - i * .08 : .9})).join('') + range(9).map(i => { const x = 40 + i * 34 + 10 * hash(i), y = 598 + 20 * hash(i + 4); return P(`M${x - 9} ${y}L${x} ${y - 13}L${x + 9} ${y}M${x} ${y - 13}L${x + 3} ${y - 2}`, null, {stroke: K, sw: 1, o: .6}); }).join('') + rose(312, 74, 30) + aged(k, 0, 0, 360, 640) + k.outline(9, 9, 342, 622, K, 2, 0) + k.outline(14, 14, 332, 612, K, .7, 0));
  /** The rose of the winds. */
  const rose = (x, y, r) => k.O(x, y, r * .62, null, {stroke: K, sw: .8, o: .7}) + range(8).map(i => { const a = i / 8 * PI * 2, l = i % 2 ? r * .58 : r, b = .2; return P(`M${x} ${y}L${x + Math.cos(a - b) * l * .3} ${y + Math.sin(a - b) * l * .3}L${x + Math.cos(a) * l} ${y + Math.sin(a) * l}Z`, K, {o: .8}) + P(`M${x} ${y}L${x + Math.cos(a + b) * l * .3} ${y + Math.sin(a + b) * l * .3}L${x + Math.cos(a) * l} ${y + Math.sin(a) * l}Z`, G) + P(`M${x} ${y}L${x + Math.cos(a + b) * l * .3} ${y + Math.sin(a + b) * l * .3}L${x + Math.cos(a) * l} ${y + Math.sin(a) * l}Z`, null, {stroke: K, sw: .6}); }).join('');
  /** A name on a map: paper in a double frame, its corners cut in. */
  const cartouche = (x, y, w, h, colour = W, line = K) => { const c = Math.min(7, h * .16), d = (e, r) => `M${x + e + r} ${y + e}L${x + w - e - r} ${y + e}Q${x + w - e - r} ${y + e + r} ${x + w - e} ${y + e + r}L${x + w - e} ${y + h - e - r}Q${x + w - e - r} ${y + h - e - r} ${x + w - e - r} ${y + h - e}L${x + e + r} ${y + h - e}Q${x + e + r} ${y + h - e - r} ${x + e} ${y + h - e - r}L${x + e} ${y + e + r}Q${x + e + r} ${y + e + r} ${x + e + r} ${y + e}Z`; return k.raised(P(d(0, c), colour), {y: 2, b: 6, o: .2}) + P(d(0, c), null, {stroke: line, sw: 1.5}) + P(d(4, c), null, {stroke: line, sw: .6}); };
  /** A dotted way through points, drawn as q grows, with a cross at its end. */
  const way = (points, q = 1) => { const n = Math.floor((points.length - 1) * 9 * q); return range(n).map(i => { const j = Math.floor(i / 9), u = (i % 9) / 9, [a, b] = [points[j], points[j + 1]]; return k.O(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + 5 * Math.sin(u * PI), 2, Q); }).join('') + (q >= 1 ? P(`M${points.at(-1)[0] - 7} ${points.at(-1)[1] - 7}l14 14m0 -14l-14 14`, null, {stroke: Q, sw: 3.4}) : ''); };
  return {...bench(k, {
    a: 'middle', size: 35, lead: 1.08, top: 104, slipped: true, rowSize: 22, ground: sheet,
    slip: (x, y, w, h, {on}) => cartouche(x, y, w, h, on ? Q : W, on ? k.on(Q) : K), ink: on => on ? k.on(Q) : K, quiet: on => on ? k.on(Q) : k.CS,
    photo: (x, y, w, h, marks, {big} = {}) => { const e = big ? 8 : 4; return k.raised(R(x, y, w, h, W), {y: 2, b: 7, o: .25}) + k.clip(x + e, y + e, w - 2 * e, h - 2 * e, marks) + k.outline(x, y, w, h, K, 1.4, 0) + k.outline(x + e, y + e, w - 2 * e, h - 2 * e, K, .7, 0); },
    number: (x, y, n, size, on) => T(x, y + size * .33, ROMAN[n] ?? n, size * .84, on ? k.on(Q) : Q, {a: 'middle', fit: 38}),
    behind: (y, q) => sheet() + k.g({o: q}, k.O(180, y + 200, 190, W, {o: .8}) + k.O(180, y + 200, 190, null, {stroke: K, sw: 1.4}) + k.O(180, y + 200, 182, null, {stroke: K, sw: .6}) + range(36).map(i => { const a = i / 36 * PI * 2; return k.line(180 + Math.cos(a) * 182, y + 200 + Math.sin(a) * 182, 180 + Math.cos(a) * 190, y + 200 + Math.sin(a) * 190, K, 1); }).join('')),
    edge: [W, 3.4], cut: 'plain', label: (x, y, w, h, f) => R(x, y, w, h, f, 2) + k.outline(x + 2.5, y + 2.5, w - 5, h - 5, k.on(f), .7, 1), hi: (x, y, w, size, q = 1) => range(Math.floor(w * q / 7)).map(i => k.O(x + 2 + i * 7, y + size * .22, 1.7, Q)).join(''), toys: [W, second, Q, k.shore],
  }), rose, cartouche, way, roman: n => ROMAN[n] ?? String(n)};
}

const wear = furniture => k => { Object.assign(k, light(k)); Object.assign(k, craft(k)); return furniture(k); };
const shared = ({main, dark: N, light: l, second}, G, more) => { const W = blend(l, WHITE, .3), Q = firm(blend, main, l, 4.2); return {main, second, light: l, dark: N, N, G, K: N, Q, ON: [WHITE, N], BIG: WHITE, S: blend(N, l, .24), B: blend(N, l, .5), W, L: blend(G, N, .2), CARD: W, CK: N, CS: blend(N, l, .26), CQ: Q, CP: Q, CL: blend(W, N, .25), brown: '#7A5426', shore: blend(l, second, .34), folder: blend(second, l, .25), hues: [Q, second, blend(N, l, .4), blend(Q, l, .5)], ...more}; };
export const {make, brush, piece, looks} = hands({fallback: DEFAULT, faces: facesFrom(FACES, ['Oswald', 'Source Serif 4'], WEIGHTS), looks: {
  chapter: {inks: p => { const l = p.light, G = blend(p.dark, '#000000', .1), W = blend(l, WHITE, .2); return shared(p, G, {Q: p.second, CQ: firm(blend, p.main, l, 4.2), ON: [p.dark, WHITE], K: W, S: blend(W, G, .24), B: blend(W, G, .5), L: blend(G, W, .22), W, night: true, hues: [p.second, firm(blend, p.main, l), W, blend(p.second, G, .4)]}); }, tools: wear(chapter)},
  file: {inks: p => shared(p, blend(p.light, WHITE, .35)), tools: wear(file)},
  map: {inks: p => shared(p, blend(p.light, WHITE, .12)), tools: wear(map)},
}});
