// Grunge: rough and by hand, in three looks. The drawings are shared (library/_shared/calm), paper and tape come from craft.js; here are the
// colours, the faces and the furniture of each look:
//
//   zine     a photocopied page: white paper with the dirt of a copier, words on black strips, pictures torn out of a paper
//   tape     a black wall with strips of tape in the colours of the set, written on with a marker
//   street   a wall of posters torn off layer by layer, stencil letters
import {hands, facesFrom, blend, contrast, hash, range} from '/library/_shared/calm/hand.js';
import {bench, craft, firm} from '/library/_shared/calm/craft.js';
import {light} from '/library/_shared/calm/light.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#E8641B', dark: '#161513', light: '#EDE8DC', second: '#C6DB3E'};
const WEIGHTS = {'Oswald': [600, 400], 'Bebas Neue': 400, 'Work Sans': 500, 'Rubik': [700, 500]};
const FACES = {zine: [['Anton', 400, .005], ['Special Elite', 400, 0]], tape: [['Permanent Marker', 400, 0], ['Barlow Condensed', 600, .005]], street: [['Stardos Stencil', 700, 0], ['Barlow Condensed', 600, .005]]};
const WHITE = '#FFFFFF';

// ---------------------------------------------------------------- a photocopied zine
function zine(k) {
  const {R, P, T, O, G, Q, N, second} = k, paper = blend(G, WHITE, .55);
  /** The page as it comes out of the copier: toner at the edges, specks, a crooked band. */
  const page = () => k.kept(`zine ${G} ${N}`, () => R(0, 0, 360, 640, G) + k.specks(420, N, {o: .5, big: 1.4}) + k.print(0, 470, 360, 170, N, (u, v) => .62 * v - .1, {pitch: 6, o: .34}) + P(k.edgeOf(-20, -30, 400, 46, {seed: 4, rough: 5}), N) + P(k.edgeOf(-30, -20, 42, 700, {seed: 9, rough: 3}), N) + k.specks(160, G, {seed: 50, o: .7, big: 1.2, h: 16}));
  /** Words on a strip of their own, as glued on by hand. */
  const strip = (x, y, s, size, colour, {a = 'start', i = 0} = {}) => {
    const w = k.wide(s, size), l = a === 'middle' ? x - w / 2 : x, black = i % 2 === 0;
    return k.sheetOf(l - 10, y - size * .98, w + 20, size * 1.18, black ? N : Q, {seed: i + 3, cut: 'snip', turn: i % 2 ? 1.2 : -1.4, shade: .3}) + k.g({at: [l + w / 2, y - size * .4], turn: i % 2 ? 1.2 : -1.4}, T(l, y, s, size, black ? G : k.on(Q), {fit: 400}));
  };
  return {...bench(k, {
    a: 'middle', size: 46, lead: 1.22, top: 100, up: true, rowSize: 26, ground: page, letters: strip,
    slip: (x, y, w, h, {i = 0, on, big, plate}) => k.sheetOf(x, y, w, h, on ? Q : plate || big ? N : paper, {seed: i + 2, cut: big || plate ? 'torn' : 'snip', turn: big ? 0 : (hash(i + 3) - .5) * 1.4, shade: .3}),
    ink: on => on ? k.on(Q) : k.K, quiet: on => on ? k.on(Q) : k.S,
    photo: (x, y, w, h, marks, {i = 0, big} = {}) => k.piece(x, y, w, h, marks, {seed: i + 6, turn: big ? -.8 : (hash(i + 8) - .5) * 4, edge: WHITE, rough: big ? 3.4 : 2.2}),
    number: (x, y, n, size, on) => k.sheetOf(x - 15, y - 17, 30, 34, on ? N : Q, {seed: n, cut: 'snip', turn: n % 2 ? -4 : 3}) + T(x, y + size * .4, n, size * .92, on ? G : k.on(Q), {a: 'middle', fit: 30}),
    behind: (y, q) => page() + k.g({x: -380 * (1 - q)}, k.sheetOf(-20, y + 70, 420, 230, Q, {seed: 12, rough: 5, turn: -3})) + k.print(0, y + 40, 360, 260, N, (u, v) => .5 - v * .5, {pitch: 8, o: .28}),
    edge: [WHITE, 4], cut: 'snip', hi: (x, y, w, size, q = 1) => k.scrawl(range(9).map(i => [x + w * i / 8, y + size * .17 + (i % 2 ? 2.4 : -1.6)]), Q, 4.6, q), toys: [paper, Q, N, blend(Q, G, .45)],
  }), strip, paper};
}

// ---------------------------------------------------------------- tape and a marker on a black wall
function tape(k) {
  const {R, T, G, K, Q, N, second, light: pale} = k, TAPES = [pale, second, Q];
  const wall = () => k.kept(`tape ${G}`, () => R(0, 0, 360, 640, G) + range(9).map(i => k.halo(360 * hash(i + 2), 640 * hash(i + 12), 150, blend(G, WHITE, .12), .4)).join('') + k.specks(500, WHITE, {o: .16, big: 1.1}) + range(14).map(i => k.scrawl([[360 * hash(i + 31), 640 * hash(i + 61)], [360 * hash(i + 31) + 60 * (hash(i + 5) - .5), 640 * hash(i + 61) + 34 * (hash(i + 7) - .3)]], WHITE, .7, 1, .1)).join('') + k.g({at: [180, 590], turn: -7}, k.tape(180, 590, 460, 44, 0, Q, 1)) + k.g({at: [180, 628], turn: 4}, k.tape(180, 628, 460, 40, 0, second, 1)));
  /** A strip of tape from edge to edge of its words. */
  const stuck = (x, y, w, h, colour, i = 0, turn = 0) => k.g({at: [x + w / 2, y + h / 2], turn}, k.tape(x + w / 2, y + h / 2, w, h, 0, colour, 1));
  const strip = (x, y, s, size, colour, {a = 'start', i = 0} = {}) => { const w = k.wide(s, size), l = a === 'middle' ? x - w / 2 : x, c = TAPES[i % 3], turn = i % 2 ? 1.6 : -1.8; return stuck(l - 14, y - size * .94, w + 28, size * 1.24, c, i, turn) + k.g({at: [l + w / 2, y - size * .3], turn}, T(l, y, s, size, k.on(c), {fit: 400})); };
  const taped = (x, y, w, h, marks, {i = 0, big, turn = big ? .6 : (hash(i + 4) - .5) * 5} = {}) => k.g({at: [x + w / 2, y + h / 2], turn}, k.raised(R(x, y, w, h, WHITE, 1), {y: 3, b: 9, o: .5}) + k.clip(x, y, w, h, marks, 1) + k.tape(x + w * .16, y + 2, Math.min(74, w * .4), Math.min(20, h * .16), -24, TAPES[(i + 1) % 3], .94) + k.tape(x + w * .86, y + h - 3, Math.min(74, w * .4), Math.min(20, h * .16), -20, TAPES[(i + 2) % 3], .94));
  return {...bench(k, {
    a: 'middle', size: 44, lead: 1.3, top: 100, rowSize: 25, ground: wall, letters: strip,
    slip: (x, y, w, h, {i = 0, on, plate, card}) => stuck(x, y, w, h, on ? Q : plate ? pale : card ? blend(pale, G, .06) : TAPES[i % 2], i, plate ? -.6 : (hash(i + 3) - .5) * 1.6),
    ink: on => on ? k.on(Q) : N, quiet: on => on ? k.on(Q) : blend(N, pale, .24),
    photo: taped, number: (x, y, n, size, on) => T(x, y + size * .36, n, size * 1.05, on ? k.on(Q) : N, {a: 'middle', fit: 34}),
    behind: (y, q) => wall() + [[-10, y + 40, 390, 54, second, -9], [-20, y + 150, 400, 46, Q, 6]].map(([x, v, w, h, c, turn], i) => k.g({x: (i ? 420 : -420) * (1 - q)}, stuck(x, v, w, h, c, i, turn))).join(''),
    edge: [WHITE, 3.4], label: (x, y, w, h, f) => stuck(x - 5, y, w + 10, h, f, 1, -.8), hi: (x, y, w, size, q = 1) => k.scrawl(range(7).map(i => [x + w * i / 6, y + size * .2 + (i % 2 ? 2 : -2)]), second, 5, q),
    arrive: (q, x, y, w, h, marks) => k.clip(0, y - 40, 360 * q, h + 90, marks), toys: [pale, second, Q, blend(G, WHITE, .35)],
  }), wall, stuck, strip, taped, TAPES};
}

// ---------------------------------------------------------------- posters torn off a wall
function street(k) {
  const {R, P, T, G, Q, N, second, light: pale} = k, LAYERS = [pale, Q, second, blend(N, pale, .3)];
  const brick = () => k.kept(`street ${G} ${Q} ${second}`, () => R(0, 0, 360, 640, G) + k.specks(640, N, {o: .3, big: 2}) + k.specks(300, WHITE, {seed: 9, o: .3, big: 1.4}) + [[-60, 18, 190, 84, 1, -5], [220, -24, 190, 120, 2, 7], [250, 470, 160, 130, 1, -8], [-50, 540, 210, 120, 3, 6], [150, 596, 130, 80, 2, -4]].map(([x, y, w, h, c, turn], i) => k.sheetOf(x, y, w, h, blend(LAYERS[c], G, .28), {seed: i + 20, rough: 6, turn, edge: WHITE, shade: .2})).join('') + k.specks(200, N, {seed: 70, o: .3, big: 1.2}));
  /** A poster: paper torn at its edge, with the white of the sheet showing. */
  const poster = (x, y, w, h, colour, i = 0, turn = 0) => k.sheetOf(x, y, w, h, colour, {seed: i + 31, rough: 4, turn, edge: WHITE, shade: .34});
  return {...bench(k, {
    a: 'middle', size: 43, lead: 1.02, top: 104, up: true, slipped: true, rowSize: 24, ground: brick,
    slip: (x, y, w, h, {i = 0, on, big, plate}) => poster(x, y, w, h, on ? Q : big || plate ? pale : blend(pale, WHITE, i % 2 ? .5 : .1), i, big || plate ? -.5 : (hash(i + 2) - .5) * 1.6),
    ink: on => on ? k.on(Q) : N, quiet: on => on ? k.on(Q) : blend(N, pale, .26),
    photo: (x, y, w, h, marks, {i = 0, big} = {}) => k.piece(x, y, w, h, marks, {seed: i + 44, turn: big ? .7 : (hash(i + 1) - .5) * 5, rough: big ? 4.4 : 2.8, rim: 4}),
    number: (x, y, n, size, on) => P(k.edgeOf(x - 16, y - 18, 32, 36, {seed: n + 3, rough: 2}), on ? N : Q) + T(x, y + size * .33, n, size * .92, on ? pale : k.on(Q), {a: 'middle', fit: 30}),
    behind: (y, q) => brick() + k.g({y: 420 * (1 - q)}, poster(24, y + 30, 312, 420, Q, 3, -3) + poster(-30, y + 230, 220, 280, second, 5, 5)),
    edge: [WHITE, 4], cut: 'torn', hi: (x, y, w, size, q = 1) => k.clip(x - 4, y, (w + 8) * q, size * .5, P(k.edgeOf(x - 3, y + size * .1, w + 6, 7, {seed: 2, rough: 1.4}), Q)), toys: [pale, Q, second, blend(N, pale, .4)],
  }), brick, poster, LAYERS};
}

const wear = furniture => k => { Object.assign(k, light(k)); Object.assign(k, craft(k)); return furniture(k); };
export const {make, brush, piece, looks} = hands({fallback: DEFAULT, faces: facesFrom(FACES, ['Anton', 'Barlow Condensed'], WEIGHTS), looks: {
  zine: {inks: ({main, dark: N, light: l, second}) => { const G = blend(l, WHITE, .2), Q = firm(blend, main, G, 3); return {main, second, light: l, dark: N, N, G, K: N, Q, ON: [N, G], BIG: G, S: blend(N, G, .26), B: blend(N, G, .5), W: blend(G, WHITE, .55), L: blend(G, N, .2), CARD: N, CK: G, CS: blend(G, N, .2), CQ: Q, CP: Q, CL: blend(N, G, .3), hues: [Q, N, blend(N, G, .5), blend(Q, G, .5)]}; }, tools: wear(zine)},
  tape: {inks: ({main: Q, dark, light: l, second}) => { const G = blend(dark, '#000000', .12), N = blend(dark, '#000000', .2); return {main: Q, second, light: l, dark, N, G, K: l, Q, ON: [N, WHITE], BIG: WHITE, S: blend(l, G, .22), B: blend(l, G, .5), W: l, L: blend(G, l, .2), CARD: l, CK: N, CS: blend(N, l, .22), CQ: Q, CP: firm(blend, Q, l, 3.6), CL: blend(l, N, .25), night: true, hues: [Q, second, l, blend(Q, G, .4)]}; }, tools: wear(tape)},
  street: {inks: ({main, dark: N, light: l, second}) => { const G = blend('#A9A69F', l, .25), Q = firm(blend, main, l, 3); return {main, second, light: l, dark: N, N, G, K: N, Q, ON: [N, WHITE], BIG: WHITE, S: blend(N, l, .18), B: blend(N, G, .34), W: l, L: blend(G, N, .22), CARD: l, CK: N, CS: blend(N, l, .22), CQ: Q, CP: Q, CL: blend(l, N, .25), hues: [Q, N, second, blend(Q, l, .4)]}; }, tools: wear(street)},
}});
