// Chalkboard: explained at the board, in three looks. The drawings are shared (library/_shared/calm), the furniture of a look is made by
// `bench` (craft.js); here are the colours, the faces and what is the look's own:
//
//   slate       a school board with the dust of chalk; frames, lines and words drawn by hand
//   marker      a white board: frames and arrows by marker, pictures under round magnets
//   blueprint   white lines on blue: corners that run over, dimensions with arrows
import {hands, facesFrom, blend, contrast, glide, hash, part, range, PI} from '/library/_shared/calm/hand.js';
import {bench, craft, firm} from '/library/_shared/calm/craft.js';
import {light} from '/library/_shared/calm/light.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#2A62B0', dark: '#23443A', light: '#F5F4EC', second: '#F4D35E'};
const WEIGHTS = {'Neucha': 400, 'Nunito': 600, 'Pangolin': 400, 'Kalam': [700, 400]};
const FACES = {slate: [['Cabin Sketch', 700, 0], ['Patrick Hand', 400, 0]], marker: [['Shantell Sans', 700, -.02], ['Shantell Sans', 500, -.01]], blueprint: [['Architects Daughter', 400, -.02], ['Share Tech Mono', 400, -.02]]};
const WHITE = '#FFFFFF';
/** A frame drawn by hand: four strokes, each a little past the corner and not quite straight. */
const byHand = (x, y, w, h, seed = 1, over = 3) => { const j = i => (hash(seed + i * 2.3) - .5) * 3, side = (a, b, i) => range(7).map(n => { const q = n / 6, s = Math.sin(q * PI) * j(i + 9); return [a[0] + (b[0] - a[0]) * q + (a[0] === b[0] ? s : 0), a[1] + (b[1] - a[1]) * q + (a[1] === b[1] ? s : 0)]; }); return [side([x - over, y], [x + w + over, y], 1), side([x + w, y - over], [x + w, y + h + over], 2), side([x + w + over, y + h], [x - over, y + h], 3), side([x, y + h + over], [x, y - over], 4)]; };

// ---------------------------------------------------------------- chalk
function slate(k) {
  const {R, P, G, K, Q, L} = k;
  /** A stroke of chalk: a soft wide one, a firm one and the grain of the board that shows through. */
  const chalk = (points, colour = K, w = 2.6, q = 1) => k.D(points, colour, w * 1.5, q, {cap: 'round', o: .28}) + k.D(points, colour, w, q, {cap: 'round', o: .92}) + k.D(points.map(([x, y], i) => [x + .7 * Math.sin(i * 3.1), y + .6 * Math.cos(i * 2.3)]), G, w * .26, q, {dash: [.7, 5.3, 2.1, 9, .5, 3.4, 1.3, 13], o: .5});
  const frame = (x, y, w, h, colour = K, sw = 2.4, seed = 1, q = 1) => byHand(x, y, w, h, seed).map((s, i) => chalk(s, colour, sw, Math.max(0, Math.min(1, q * 4 - i)))).join('');
  /** A field filled with the side of a piece of chalk. */
  const rubbed = (x, y, w, h, colour, o = 1) => k.kept(`rubbed ${[x, y, w, h].map(Math.round)} ${colour} ${G}`, () => k.clip(x, y, w, h, R(x, y, w, h, colour, 0, .9 * o) + range(Math.ceil((w + h) / 5)).map(i => k.D([[x + i * 5 - h, y + h], [x + i * 5, y]], i % 3 ? colour : G, i % 3 ? 3 : .8, 1, {o: i % 3 ? .5 : .28})).join(''))) ;
  const board = () => k.kept(`slate ${G}`, () => R(0, 0, 360, 640, G) + [[90, 130, 190, .1], [290, 260, 170, .07], [120, 420, 210, .09], [280, 560, 160, .1]].map(([x, y, r, o]) => k.halo(x, y, r, WHITE, o)).join('') + range(12).map(i => k.g({turn: -14 + 6 * hash(i), at: [180, 320], o: .05}, k.D([[-20, 40 + i * 54], [380, 60 + i * 54 + 20 * hash(i + 3)]], WHITE, 16 + 14 * hash(i + 5), 1, {cap: 'round'}))).join('') + k.specks(420, WHITE, {o: .2, big: .9}) + R(0, 612, 360, 28, '#7A5733') + R(0, 612, 360, 3, '#A67C4E') + k.raised(R(214, 604, 46, 9, k.light, 4), {y: 1, b: 3, o: .3}) + k.raised(R(270, 605, 26, 8, k.second, 4), {y: 1, b: 3, o: .3}));
  const framed = (x, y, w, h, marks, {i = 0} = {}) => k.clip(x + 3, y + 3, w - 6, h - 6, marks) + frame(x, y, w, h, i % 2 ? Q : K, 3, i + 2);
  return {...bench(k, {
    a: 'middle', size: 38, lead: 1.08, top: 102, rowSize: 26, ground: board,
    slip: (x, y, w, h, {i = 0, on, plate}) => on ? rubbed(x, y, w, h, Q) : plate ? k.raised(R(x, y, w, h, G), {y: 3, b: 10, o: .3}) + frame(x + 6, y + 6, w - 12, h - 12, K, 2, i + 3) : frame(x, y, w, h, K, 2.2, i + 3), ink: on => on ? k.on(Q) : K, quiet: on => on ? k.on(Q) : k.S,
    photo: framed, number: (x, y, n, size, on) => k.T(x, y + size * .32, n, size * .92, on ? k.on(Q) : Q, {a: 'middle', fit: 32}) + (on ? '' : k.loop(x, y, size * .58, size * .58, Q, 1, 2.2, n)),
    behind: (y, q) => board() + range(18).map(i => { const a = i / 18 * PI * 2 + .1, r = 182 + 10 * hash(i), l = i % 2 ? 24 : 40; return Math.sin(a) * r < -128 ? '' : chalk([[180 + Math.cos(a) * r, y + 170 + Math.sin(a) * r], [180 + Math.cos(a) * (r + l), y + 170 + Math.sin(a) * (r + l)]], i % 3 ? K : Q, 3, q); }).join(''),
    edge: [K, 3], label: (x, y, w, h, f) => f === Q ? rubbed(x, y, w, h, f) : R(x, y, w, h, f, 2), cut: 'plain', hi: (x, y, w, size, q = 1) => chalk(range(13).map(i => [x + w * i / 12, y + size * .2 + 1.6 * Math.sin(i * 1.3)]), Q, 3.2, q),
    bar: (x, y, w, h, q, {i = 0, on = false} = {}) => frame(x, y, w, h, blend(G, K, .6), 1.6, i + 5) + (q > .02 ? k.clip(x + 2, y + 2, (w - 4) * q, h - 4, rubbed(x + 2, y + 2, w - 4, h - 4, on ? Q : k.hues[(i + 1) % k.hues.length])) : ''),
    col: (x, foot, w, h, q, {on = false} = {}) => h * q < 3 ? '' : k.clip(x, foot - h * q, w, h * q, rubbed(x, foot - h, w, h, on ? Q : blend(G, K, .5))) + chalk([[x, foot - h * q], [x + w, foot - h * q]], on ? Q : K, 2.2),
    ring: (x, y, r, q, {w = 20} = {}) => k.O(x, y, r, null, {stroke: L, sw: w * .7, dash: [3, 4]}) + (q > 0 ? P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: Q, sw: w * .7}) + P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: G, sw: 1, o: .5}) : ''),
    arrive: (q, x, y, w, h, marks) => k.clip(x - 14, y - 10, (w + 28) * q, h + 24, marks), toys: [K, Q, blend(G, K, .5), blend(Q, WHITE, .4)],
  }), chalk, frame, rubbed, board, framed};
}

// ---------------------------------------------------------------- a white board
function marker(k) {
  const {R, O, G, K, Q, N, W, second} = k;
  const ink = (points, colour = K, w = 3, q = 1) => k.D(points, colour, w, q, {cap: 'round', o: .92});
  const frame = (x, y, w, h, colour = K, sw = 2.8, seed = 1, q = 1) => byHand(x, y, w, h, seed, 1).map((s, i) => ink(s, colour, sw, Math.max(0, Math.min(1, q * 4 - i)))).join('');
  const board = () => k.kept(`marker ${G} ${Q}`, () => k.fade(0, 0, 360, 640, [[0, WHITE], [.5, G], [1, blend(G, N, .05)]]) + k.P('M-20 260L250 -20L330 -20L-20 350Z', WHITE, {o: .7}) + k.P('M130 660L380 400L380 452L186 660Z', WHITE, {o: .6}) + range(5).map(i => k.D([[30 + 60 * i, 590 - 90 * hash(i)], [130 + 50 * i, 560 - 90 * hash(i + 2)]], Q, 12, 1, {cap: 'round', o: .025})).join('') + k.outline(0, 0, 360, 640, blend(N, G, .66), 12, 0) + k.outline(6, 6, 348, 628, blend(N, G, .45), 1, 0));
  const magnet = (x, y, c = Q, r = 8) => k.raised(O(x, y, r, c), {y: 2, b: 4, o: .4}) + O(x - r * .25, y - r * .3, r * .42, WHITE, {o: .45});
  const held = (x, y, w, h, marks, {i = 0, big} = {}) => { const turn = big ? -.8 : (hash(i + 5) - .5) * 4; return k.g({at: [x + w / 2, y], turn}, k.raised(R(x, y, w, h, WHITE, 2), {y: 3, b: 8, o: .28}) + k.clip(x + 4, y + 4, w - 8, h - 8, marks) + magnet(x + w / 2, y + 5, [Q, N, second][i % 3], big ? 11 : 8)); };
  const smear = (x, y, w, h, q = 1) => k.P(`M${x} ${y + h * .1}L${x + w * q} ${y}L${x + w * q + 3} ${y + h * .86}L${x + 3} ${y + h}Z`, second, {o: .78});
  return {...bench(k, {
    x: 30, a: 'start', size: 35, lead: 1.14, top: 98, rowSize: 23, ground: board,
    slip: (x, y, w, h, {i = 0, on, plate}) => plate ? k.raised(R(x, y, w, h, W, 3), {y: 4, b: 12, o: .28}) + magnet(x + 14, y + 8, Q, 7) + magnet(x + w - 14, y + 8, Q, 7) : on ? smear(x, y, w, h) : frame(x, y, w, h, [K, Q][i % 2], 2.4, i + 3), ink: () => K, quiet: () => k.S, photo: held,
    number: (x, y, n, size) => O(x, y, size * .56, Q) + k.T(x, y + size * .24, n, size * .68, k.on(Q), {a: 'middle', fit: 26}),
    behind: (y, q) => board() + k.within(`M20 ${y + 190}Q30 ${y - 20} 190 ${y - 16}Q352 ${y - 6} 344 ${y + 200}L352 660L8 660Z`, range(26).map(i => ink([[0, y + 40 + i * 24], [360, y - 90 + i * 24]], second, 13, Math.max(0, Math.min(1, q * 1.8 - i * .03)))).join('')),
    edge: [WHITE, 4], cut: 'plain', label: (x, y, w, h, f) => R(x, y, w, h, f, 5), hi: (x, y, w, size, q = 1) => smear(x - 3, y - size * .5, w + 6, size * .7, q),
    bar: (x, y, w, h, q, {i = 0, on = false} = {}) => (q > .01 ? k.clip(x, y, w * q, h, range(Math.ceil((w + h) / 6)).map(n => ink([[x + n * 6 - h, y + h], [x + n * 6, y]], on ? Q : k.hues[(i + 1) % k.hues.length], 4)).join('')) : '') + frame(x, y, w, h, K, 2, i + 4),
    col: (x, foot, w, h, q, {on = false} = {}) => h * q < 3 ? '' : k.clip(x, foot - h * q, w, h * q, R(x, foot - h, w, h, on ? Q : second, 0, .9) + range(Math.ceil((w + h) / 7)).map(n => ink([[x + n * 7 - h, foot], [x + n * 7, foot - h]], WHITE, 1, 1)).join('')) + ink([[x, foot], [x, foot - h * q], [x + w, foot - h * q], [x + w, foot]], K, 2),
    ring: (x, y, r, q, {w = 20} = {}) => O(x, y, r, null, {stroke: k.L, sw: w * .7}) + (q > 0 ? k.P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: Q, sw: w * .7}) : ''),
    toys: [W, Q, second, blend(N, G, .4)], lean: -2,
  }), ink, frame, board, magnet, smear};
}

// ---------------------------------------------------------------- a blueprint
function blueprint(k) {
  const {R, P, M, T, G, K, Q, S, L} = k;
  const line = (a, b, colour = K, w = 1.4, q = 1) => k.D([a, b], colour, w, q);
  /** A frame whose lines run over at the corners. */
  const frame = (x, y, w, h, colour = K, sw = 1.4, over = 6) => line([x - over, y], [x + w + over, y], colour, sw) + line([x - over, y + h], [x + w + over, y + h], colour, sw) + line([x, y - over], [x, y + h + over], colour, sw) + line([x + w, y - over], [x + w, y + h + over], colour, sw);
  /** A dimension: a line with an arrow at each end and its measure in the middle. */
  const measure = (x, y, w, s = '', q = 1, colour = Q) => { const c = x + w / 2, l = w * q / 2, gap = s ? k.wideOf(s, 15, k.small) / 2 + 7 : 0; return line([c - l, y], [c - gap, y], colour, 1.2) + line([c + gap, y], [c + l, y], colour, 1.2) + P(`M${c - l + 8} ${y - 3.4}L${c - l} ${y}L${c - l + 8} ${y + 3.4}ZM${c + l - 8} ${y - 3.4}L${c + l} ${y}L${c + l - 8} ${y + 3.4}Z`, colour) + (s ? M(c, y + 5, s, 15, colour, {a: 'middle', fit: w}) : ''); };
  const sheet = () => k.kept(`blueprint ${G}`, () => R(0, 0, 360, 640, G) + k.halo(180, 260, 400, blend(G, WHITE, .16), .6) + range(37).map(i => R(i * 10, 0, .6, 640, K, 0, i % 5 ? .07 : .17)).join('') + range(65).map(i => R(0, i * 10, 360, .6, K, 0, i % 5 ? .07 : .17)).join('') + k.outline(12, 12, 336, 616, K, 1.6, 0) + k.outline(16, 16, 328, 608, K, .6, 0));
  const framed = (x, y, w, h, marks, {big} = {}) => k.clip(x, y, w, h, marks) + frame(x - 3, y - 3, w + 6, h + 6, K, big ? 1.8 : 1.4, big ? 8 : 5);
  const hatch = (x, y, w, h, colour, gap = 6) => k.clip(x, y, w, h, range(Math.ceil((w + h) / gap)).map(i => line([x + i * gap - h, y + h], [x + i * gap, y], colour, 1.3)).join(''));
  return {...bench(k, {
    x: 30, a: 'start', size: 35, lead: 1.14, top: 98, rowSize: 23, ground: sheet,
    slip: (x, y, w, h, {on, plate}) => on ? R(x, y, w, h, Q) : R(x, y, w, h, G, 0, plate ? 1 : .75) + frame(x, y, w, h, K, 1.4, plate ? 0 : 5) + (plate ? k.outline(x + 5, y + 5, w - 10, h - 10, blend(G, K, .55), .8, 0) : ''), ink: on => on ? k.on(Q) : K, quiet: on => on ? k.on(Q) : S, photo: framed,
    number: (x, y, n, size, on) => k.O(x, y, size * .56, null, {stroke: on ? k.on(Q) : Q, sw: 1.6}) + T(x, y + size * .26, n, size * .72, on ? k.on(Q) : Q, {a: 'middle', fit: 26}),
    behind: (y, q) => sheet() + k.g({o: q}, k.O(180, y + 170, 178, null, {stroke: K, sw: 1.4}) + k.O(180, y + 170, 150, null, {stroke: K, sw: .9, dash: [7, 5]}) + line([180, y - 34], [180, 640], K, .9) + line([0, y + 170], [360, y + 170], K, .9) + hatch(0, y + 330, 360, 400, blend(G, K, .4), 11)),
    edge: [K, 2], label: (x, y, w, h, f) => R(x, y, w, h, f), cut: 'plain', hi: (x, y, w, size, q = 1) => measure(x, y + size * .3, w, '', q),
    bar: (x, y, w, h, q, {on = false} = {}) => k.outline(x, y, w, h, K, 1.2, 0) + (q > .01 ? on ? R(x, y, w * q, h, Q) : hatch(x, y, w * q, h, K) + line([x + w * q, y], [x + w * q, y + h]) : ''),
    col: (x, foot, w, h, q, {on = false} = {}) => h * q < 2 ? '' : (on ? R(x, foot - h * q, w, h * q, Q) : hatch(x, foot - h * q, w, h * q, K, 7)) + k.outline(x, foot - h * q, w, h * q, on ? Q : K, 1.3, 0),
    ring: (x, y, r, q, {w = 20} = {}) => k.O(x, y, r + w * .35, null, {stroke: K, sw: 1.1}) + k.O(x, y, r - w * .35, null, {stroke: K, sw: 1.1}) + (q > 0 ? P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: Q, sw: w * .7 - 2}) : ''),
    arrive: (q, x, y, w, h, marks) => k.clip(x - 12, y - 12, (w + 24) * q, h + 26, marks), toys: [blend(G, WHITE, .3), Q, K, blend(G, WHITE, .55)],
  }), frame, measure, sheet, framed, hatch, thin: line};
}

const wear = furniture => k => { Object.assign(k, light(k)); Object.assign(k, craft(k)); return furniture(k); };
const onBoard = (G, K, Q, {main, dark: N, light: l, second}) => ({main, second, light: l, dark: N, N, G, K, Q, ON: [N, WHITE], BIG: WHITE, S: blend(K, G, .2), B: blend(G, K, .5), W: blend(G, K, .12), L: blend(G, K, .3), CARD: G, CK: K, CS: blend(K, G, .2), CQ: Q, CP: Q, CL: blend(G, K, .35), night: true, hues: [Q, K, blend(G, K, .55), blend(Q, G, .4)]});
export const {make, brush, piece, looks} = hands({fallback: DEFAULT, faces: facesFrom(FACES, ['Cabin Sketch', 'Patrick Hand'], WEIGHTS), looks: {
  slate: {inks: p => onBoard(p.dark, p.light, p.second, p), tools: wear(slate)},
  marker: {inks: ({main, dark: N, light: l, second}) => { const G = blend(l, WHITE, .6), Q = firm(blend, main, G, 4.5), K = blend(N, '#000000', .45); return {main, second, light: l, dark: N, N: K, G, K, Q, ON: [WHITE, K], BIG: WHITE, S: blend(K, G, .26), B: second, W: WHITE, L: blend(G, K, .16), CARD: WHITE, CK: K, CS: blend(K, G, .28), CQ: Q, CP: Q, CL: blend(G, K, .2), hues: [Q, second, blend(K, G, .3), blend(Q, G, .5)]}; }, tools: wear(marker)},
  blueprint: {inks: p => onBoard(firm(blend, p.main, WHITE, 6), blend(p.light, WHITE, .5), p.second, p), tools: wear(blueprint)},
}});
