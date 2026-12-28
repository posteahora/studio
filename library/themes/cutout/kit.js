// Collage: cut and glued, in three looks. The drawings are shared (library/_shared/calm), paper and scissors come from craft.js; here are the
// colours, the faces and the furniture of each look:
//
//   scissors   large plain shapes cut from coloured paper, white cards, the speaker cut out with a white edge
//   letters    brown paper, words put together from letters of old magazines, pictures cut roughly and glued on
//   layers     sheets of coloured paper torn and laid one over another, heavy slab letters
import {hands, facesFrom, blend, contrast, hash, range, PI} from '/library/_shared/calm/hand.js';
import {bench, craft, firm} from '/library/_shared/calm/craft.js';
import {light} from '/library/_shared/calm/light.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#2A5BC4', dark: '#1C1B24', light: '#F5EFE2', second: '#F3B92F'};
const WEIGHTS = {'Rubik': [700, 500], 'Bricolage Grotesque': 700, 'Work Sans': 500, 'Roboto Slab': [800, 500]};
const FACES = {scissors: [['Londrina Solid', 400, .01], ['DM Sans', 500, -.01]], letters: [['Anton', 400, .01], ['DM Sans', 700, -.01]], layers: [['Alfa Slab One', 400, 0], ['Zilla Slab', 600, 0]]};
const WHITE = '#FFFFFF';

/** A leaf with rounded fingers, as cut without lifting the scissors; x, y its middle. */
const leaf = (x, y, s, n = 5) => `M${range(120).map(i => { const a = i / 120 * PI * 2, r = 46 + 24 * Math.cos(n * a) + 5 * Math.cos(a - 1); return `${(x + Math.sin(a) * r * s).toFixed(1)} ${(y - Math.cos(a) * r * s * 1.1).toFixed(1)}`; }).join('L')}Z`;
/** A round shape that is not quite round. */
const pebble = (x, y, rx, ry, seed = 0) => `M${range(9).map(i => { const a = i / 8 * PI * 2, d = 1 + .13 * Math.sin(a * 2 + seed) + .06 * Math.sin(a * 3 + seed * 2); return [x + Math.cos(a) * rx * d, y + Math.sin(a) * ry * d]; }).map(([X, Y], i, all) => { if (!i) return `${X.toFixed(1)} ${Y.toFixed(1)}`; const at = j => { const a = j / 8 * PI * 2, d = 1 + .13 * Math.sin(a * 2 + seed) + .06 * Math.sin(a * 3 + seed * 2); return [x + Math.cos(a) * rx * d * 1.08, y + Math.sin(a) * ry * d * 1.08]; }, [cx, cy] = at(i - .5); return `Q${cx.toFixed(1)} ${cy.toFixed(1)} ${X.toFixed(1)} ${Y.toFixed(1)}`; }).join('')}Z`;

// ---------------------------------------------------------------- coloured paper
function scissors(k) {
  const {R, P, T, G, K, Q, second, rose, fern: green} = k;
  const cut = (d, colour, o = .2) => k.raised(P(d, colour), {y: 2, b: 5, o});
  const table = () => k.kept(`scissors ${G} ${Q} ${second}`, () => R(0, 0, 360, 640, G) + cut(pebble(334, 36, 92, 84, 1), second) + cut(pebble(8, 600, 120, 96, 3), rose) + cut(leaf(26, 60, .74), green) + cut(leaf(338, 598, .92, 6), Q));
  const card = (x, y, w, h, colour, i = 0, turn = 0) => k.sheetOf(x, y, w, h, colour, {seed: i + 3, cut: 'snip', turn, shade: .2});
  return {...bench(k, {
    a: 'middle', size: 46, up: s => s.replaceAll('×', 'x'), lead: .98, top: 100, slipped: true, rowSize: 27, ground: table,
    slip: (x, y, w, h, {i = 0, on, big, plate}) => card(x, y, w, h, on ? Q : big || plate ? WHITE : [WHITE, k.pale][i % 2], i, big || plate ? 0 : (hash(i + 1) - .5) * 1.2),
    ink: on => on ? k.on(Q) : K, quiet: on => on ? k.on(Q) : k.S,
    photo: (x, y, w, h, marks, {i = 0, big} = {}) => k.piece(x, y, w, h, marks, {seed: i + 12, cut: 'snip', turn: big ? -.6 : (hash(i + 5) - .5) * 4, rim: 4, shade: .22}),
    number: (x, y, n, size, on) => cut(pebble(x, y, 19, 19, n), on ? WHITE : [Q, second, green, rose][(n - 1) % 4]) + T(x, y + size * .34, n, size * .95, on ? Q : k.on([Q, second, green, rose][(n - 1) % 4]), {a: 'middle', fit: 28}),
    behind: (y, q) => table() + k.g({at: [180, y + 160], s: Math.max(.01, q)}, cut(pebble(180, y + 190, 178, 214, 2), Q)) + k.g({at: [40, y + 120], turn: -30 * (1 - q), s: Math.max(.01, q)}, cut(leaf(44, y + 90, .72), second)) + k.g({at: [320, y + 60], s: Math.max(.01, q)}, cut(pebble(322, y + 40, 34, 30, 5), rose)),
    edge: [WHITE, 5], cut: 'snip', hi: (x, y, w, size, q = 1) => k.clip(x - 6, y, (w + 12) * q, size * .6, P(`M${x - 3} ${y + size * .13}L${x + w + 4} ${y + size * .08}L${x + w + 2} ${y + size * .08 + 7}L${x - 2} ${y + size * .13 + 6}Z`, second)), toys: [WHITE, Q, second, green],
  }), cutOf: cut, table, leafOf: leaf, pebble, card};
}

// ---------------------------------------------------------------- letters from magazines
function letters(k) {
  const {R, P, T, G, K, Q, N, second, light: pale} = k;
  const kraft = () => k.kept(`letters ${G}`, () => R(0, 0, 360, 640, G) + k.specks(700, blend(G, N, .5), {o: .3, big: 1.1}) + k.specks(400, blend(G, WHITE, .5), {seed: 5, o: .35, big: 1.1}) + k.fade(0, 0, 360, 640, [[0, WHITE, .1], [.4, WHITE, 0], [1, N, .12]]));
  const cutting = (x, y, w, h, colour, i = 0, turn = 0) => k.sheetOf(x, y, w, h, colour, {seed: i + 9, cut: 'snip', turn, shade: .32});
  const glued = (x, y, w, h, marks, {i = 0, big, turn = big ? 1 : (hash(i + 3) - .5) * 6} = {}) => k.piece(x, y, w, h, marks, {seed: i + 21, cut: 'snip', turn, rim: big ? 5 : 3.5, shade: .34}) + (big ? k.g({at: [x + w / 2, y + h / 2], turn}, k.tape(x + w / 2, y - 2, 86, 22, -3, second, .9)) : '');
  return {...bench(k, {
    a: 'middle', size: 45, lead: 1.24, top: 104, up: true, rowSize: 25, room: 250, ground: kraft, letters: (x, y, s, size, colour, {i = 0} = {}) => k.ransom(x, y, s, size, {a: 'middle', fit: 316, seed: i * 7 + 2}),
    slip: (x, y, w, h, {i = 0, on, plate}) => cutting(x, y, w, h, on ? Q : plate ? pale : [pale, WHITE][i % 2], i, plate ? 0 : (hash(i + 3) - .5) * 1.6),
    ink: on => on ? k.on(Q) : N, quiet: on => on ? k.on(Q) : blend(N, pale, .24),
    photo: glued, number: (x, y, n, size) => k.ransom(x, y + size * .38, String(n), size * 1.05, {a: 'middle', fit: 40, seed: n * 3}),
    behind: (y, q) => kraft() + k.g({x: 400 * (1 - q)}, cutting(30, y + 34, 300, 420, second, 2, 4) + cutting(12, y + 90, 300, 420, Q, 4, -4)),
    edge: [WHITE, 5], cut: 'snip', hi: (x, y, w, size, q = 1) => k.scrawl([[x, y + size * .2], [x + w * .5, y + size * .16], [x + w, y + size * .19]], Q, 4, q), toys: [pale, Q, second, N],
  }), kraft, cutting, glued};
}

// ---------------------------------------------------------------- torn layers
function layers(k) {
  const {R, T, G, K, Q, N, second, rose, fern: green, light: pale} = k;
  const torn = (x, y, w, h, colour, i = 0, turn = 0) => k.sheetOf(x, y, w, h, colour, {seed: i + 5, rough: 4.4, turn, edge: WHITE, shade: .26});
  const ground = () => k.kept(`layers ${G} ${Q} ${second}`, () => R(0, 0, 360, 640, G) + torn(-40, 520, 460, 180, second, 1, -4) + torn(-40, 566, 460, 160, Q, 2, 3) + torn(-40, -70, 460, 110, green, 3, 2.4) + torn(-40, -86, 460, 98, Q, 4, -2));
  return {...bench(k, {
    a: 'middle', size: 38, lead: 1.12, top: 104, rowSize: 22, ground,
    slip: (x, y, w, h, {i = 0, on, plate}) => torn(x, y, w, h, on ? Q : plate ? pale : [WHITE, blend(pale, second, .3)][i % 2], i, plate ? 0 : (hash(i + 3) - .5) * 1.2),
    ink: on => on ? k.on(Q) : K, quiet: on => on ? k.on(Q) : k.S,
    photo: (x, y, w, h, marks, {i = 0, big} = {}) => k.piece(x, y, w, h, marks, {seed: i + 14, turn: big ? -.6 : (hash(i + 2) - .5) * 3.4, rough: big ? 4.6 : 3, rim: 4}),
    number: (x, y, n, size, on) => T(x, y + size * .36, n, size, on ? k.on(Q) : Q, {a: 'middle', fit: 34}),
    behind: (y, q) => R(0, 0, 360, 640, G) + [[y + 20, green, 2], [y + 92, second, -3], [y + 172, Q, 3], [y + 270, N, -2]].map(([v, c, turn], i) => k.g({y: (660 - v) * (1 - q)}, torn(-40, v, 460, 640 - v + 60, c, i + 7, turn))).join('') + torn(-40, -86, 460, 98, Q, 4, -2),
    edge: [WHITE, 5], cut: 'torn', hi: (x, y, w, size, q = 1) => k.clip(x - 4, y, (w + 8) * q, size * .6, k.P(k.edgeOf(x - 3, y + size * .12, w + 6, 6, {seed: 3, rough: 1.4}), second)), toys: [WHITE, Q, second, green],
  }), torn};
}

const wear = furniture => k => { Object.assign(k, light(k)); Object.assign(k, craft(k)); return furniture(k); };
/** Two more papers beside the two of the set, near enough to belong to it. */
const papers = (main, second) => ({rose: blend(blend(second, '#EE8FA0', .55), '#FFFFFF', .12), fern: blend(blend(main, '#3F9A6B', .62), '#FFFFFF', .1)});
const shared = ({main, dark: N, light: G, second}, ground, more) => { const Q = firm(blend, main, G, 4); return {main, second, light: G, dark: N, N, G: ground, K: N, Q, ON: [N, WHITE], BIG: WHITE, S: blend(N, G, .28), B: blend(main, G, .42), W: WHITE, L: blend(ground, N, .16), CARD: WHITE, CK: N, CS: blend(N, WHITE, .3), CQ: Q, CP: Q, CL: blend(WHITE, N, .18), pale: blend(G, second, .22), ...papers(main, second), hues: [Q, second, papers(main, second).fern, papers(main, second).rose], ...more}; };
export const {make, brush, piece, looks} = hands({fallback: DEFAULT, faces: facesFrom(FACES, ['Londrina Solid', 'DM Sans'], WEIGHTS), looks: {
  scissors: {inks: p => shared(p, p.light), tools: wear(scissors)},
  letters: {inks: p => { const kraft = blend('#C9A878', p.light, .18); return shared(p, kraft, {K: p.dark, S: blend(p.dark, kraft, .16), B: blend(p.dark, kraft, .4), W: p.light, CARD: p.light, CS: blend(p.dark, p.light, .24), PAGES: [[p.light, p.dark], [p.dark, p.light], [firm(blend, p.main, WHITE, 4), WHITE], [p.second, p.dark], [WHITE, p.dark]], CUTS: [['Abril Fatface', 400], ['DM Sans', 700]]}); }, tools: wear(letters)},
  layers: {inks: p => shared(p, blend(p.light, WHITE, .2), {CARD: p.light}), tools: wear(layers)},
}});
