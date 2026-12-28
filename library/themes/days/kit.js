// Lifestyle: days kept in pictures, in three looks. The drawings are shared (library/_shared/calm), paper and tape come from craft.js; here are
// the colours, the faces and the furniture of each look:
//
//   prints   instant prints on linen, held with paper tape, words by hand
//   film     a contact sheet: strips of film with holes and amber numbers on warm paper
//   sunlit   a plaster wall with the light of a window moving over it, arches, thin letters
import {hands, facesFrom, blend, contrast, hash, range} from '/library/_shared/calm/hand.js';
import {bench, craft, firm} from '/library/_shared/calm/craft.js';
import {light} from '/library/_shared/calm/light.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#A8603F', dark: '#3A2C26', light: '#F4ECE0', second: '#B9BE9F'};
const WEIGHTS = {'Cormorant Garamond': 600, 'Jost': 400, 'Comfortaa': [600, 500]};
const FACES = {prints: [['Caveat', 700, 0], ['Karla', 500, -.01]], film: [['Familjen Grotesk', 600, -.02], ['JetBrains Mono', 500, -.02]], sunlit: [['Instrument Serif', 400, -.01], ['Instrument Sans', 500, 0]]};
const WHITE = '#FFFFFF';

// ---------------------------------------------------------------- instant prints
function prints(k) {
  const {R, T, G, K, Q, second, W} = k;
  const linen = () => k.kept(`prints ${G}`, () => R(0, 0, 360, 640, G) + range(160).map(i => R(0, i * 4, 360, .8, blend(G, K, .3), 0, .07 + .06 * hash(i))).join('') + range(90).map(i => R(i * 4, 0, .8, 640, blend(G, K, .3), 0, .06 + .06 * hash(i + 7))).join('') + k.halo(60, 40, 340, WHITE, .5));
  /** An instant print: a white card, wider under the picture. */
  const instant = (x, y, w, h, marks, {i = 0, big, turn = big ? -1.4 : (hash(i + 2) - .5) * 6} = {}) => { const e = big ? 10 : Math.max(4, w * .05), foot = big ? 40 : e * 2.4; return k.g({at: [x + w / 2, y + h / 2], turn}, k.raised(R(x, y, w, h, W, 2), {y: 3, b: 9, o: .24}) + k.clip(x + e, y + e, w - 2 * e, h - e - foot, marks, 1) + (big || w > 90 ? k.tape(x + w / 2, y + 1, Math.min(96, w * .4), big ? 24 : 17, -3, i % 2 ? second : blend(Q, W, .45), .78) : '')); };
  return {...bench(k, {
    a: 'middle', size: 50, lead: .92, top: 98, rowSize: 30, ground: linen,
    slip: (x, y, w, h, {i = 0, on, plate, big}) => k.sheetOf(x, y, w, h, on ? Q : W, {seed: i + 2, cut: 'plain', turn: big || plate ? 0 : (hash(i + 3) - .5) * 1.4, shade: .18}) + (plate ? k.tape(x + w / 2, y, 82, 19, -2, second, .8) : ''),
    ink: on => on ? k.on(Q) : K, quiet: on => on ? k.on(Q) : k.CS, photo: instant,
    number: (x, y, n, size, on) => T(x, y + size * .36, n, size * 1.15, on ? k.on(Q) : Q, {a: 'middle', fit: 34}) + k.loop(x, y, 17, 16, on ? k.on(Q) : Q, 1, 1.6, n),
    behind: (y, q) => linen() + k.g({x: 380 * (1 - q)}, instant(66, y + 6, 296, 400, R(66, y, 300, 400, second), {i: 1, turn: 7})) + k.g({x: -380 * (1 - q)}, instant(16, y + 18, 300, 420, R(0, y, 340, 440, blend(Q, W, .35)), {i: 0, turn: -4})),
    edge: [WHITE, 4.6], cut: 'plain', hi: (x, y, w, size, q = 1) => k.scrawl([[x, y + size * .16], [x + w * .4, y + size * .12], [x + w * .75, y + size * .17], [x + w, y + size * .13]], Q, 3, q),
    label: (x, y, w, h, f) => k.tape(x + w / 2, y + h / 2, w + 8, h, -1, f, 1), toys: [W, second, Q, blend(Q, W, .5)],
  }), linen, instant};
}

// ---------------------------------------------------------------- a contact sheet
function film(k) {
  const {R, T, M, G, K, Q, N, second, W} = k, AMBER = k.amber;
  /** A strip of film along the frame: holes above and below, the pictures between, numbers in amber. */
  const holes = (x, y, w, n = 20) => range(n).map(i => R(x + (i + .3) * w / n, y, w / n * .42, 5, blend(N, G, .82), 1.2)).join('');
  const marksOf = (x, y, i) => k.words(k.small, x, y, `${12 + i}`, 11, AMBER) + k.words(k.small, x + 34, y, `${12 + i}A`, 11, AMBER);
  const strip = (y, h, first = 0, shift = 0) => R(-10, y, 380, h, N) + holes(-20 + shift, y + 4, 400) + holes(-20 + shift, y + h - 9, 400) + range(4).map(i => k.clip(-60 + shift + i * 122, y + 13, 114, h - 30, k.photo((first + i) % 6, -64 + shift + i * 122, y + 10, 122, h - 24), 2) + marksOf(-54 + shift + i * 122, y + h - 11, first + i)).join('');
  const sheet = () => k.kept(`film ${G} ${N}`, () => R(0, 0, 360, 640, G) + k.specks(300, K, {o: .1, big: 1}) + R(0, 0, 360, 34, N) + holes(-6, 23, 372) + R(0, 600, 360, 40, N) + holes(-6, 606, 372) + marksOf(22, 17, 0) + marksOf(202, 17, 1));
  const framed = (x, y, w, h, marks, {i = 0, big} = {}) => big ? R(x - 40, y, w + 80, h, N) + holes(x - 30, y + 6, w + 60) + holes(x - 30, y + h - 12, w + 60) + k.clip(x, y + 18, w, h - 46, marks, 3) + marksOf(x + 6, y + h - 16, i) : R(x, y, w, h, N, 2) + k.clip(x + 3, y + 3, w - 6, h - 6, marks, 2);
  /** The speaker in the middle frame of a strip, so that head and shoulders fit, the frames beside it dark. */
  const reel = (y, h, who = true) => R(0, y, 360, h, N) + holes(-6, y + 6, 372) + holes(-6, y + h - 12, 372) + R(-10, y + 18, who ? 58 : 72, h - 46, blend(N, Q, .3), 3) + R(who ? 312 : 298, y + 18, 72, h - 46, blend(N, Q, .3), 3) + (who ? k.clip(56, y + 18, 248, h - 46, k.window(56, y + 18, 248, h - 46, 1), 3) : '') + marksOf(62, y + h - 16, 4);
  return {...bench(k, {
    a: 'start', size: 42, lead: 1.02, top: 94, rowSize: 25, ground: sheet, window: y => ({box: [70, y + 18, 220, 566 - y], under: reel(y, 612 - y, false), r: 3}),
    slip: (x, y, w, h, {on, plate, card}) => plate ? R(x, y, w, h, N, 4) : on ? R(x, y, w, h, Q, 4) : R(x, y, w, h, W, 4) + (card ? '' : R(x, y, 4, h, N, 0)),
    ink: on => on ? k.on(Q) : K, quiet: on => on ? k.on(Q) : k.S, photo: framed,
    number: (x, y, n, size, on) => k.words(k.small, x, y + size * .3, `${n}A`, size * .78, on ? k.on(Q) : Q, {a: 'middle', fit: 40}),
    rad: 4, label: (x, y, w, h, f) => R(x, y, w, h, f, 4), cut: 'plain', hi: (x, y, w, size, q = 1) => k.loop(x + w / 2, y - size * .28, w / 2 + 9, size * .56, Q, q, 2.6),
    arrive: (q, x, y, w, h, marks) => k.g({x: 380 * (1 - q)}, marks), toys: [W, N, Q, second],
  }), holes, strip, framed, reel};
}

// ---------------------------------------------------------------- the light of a window
function sunlit(k) {
  const {R, P, T, G, K, Q, second, W} = k;
  /** The light: panes thrown on the wall and the shade of leaves in them, slowly moving. */
  const light = t => { const d = 7 * Math.sin(t * .35), X = [[-10, 104], [112, 226], [234, 348]]; return k.blur(X.map(([a, b]) => range(3).map(j => { const y = 20 + j * 204, s = -44; return P(`M${a + d + 60} ${y}L${b + d + 60} ${y + s}L${b + d + 26} ${y + s + 184}L${a + d + 26} ${y + 184}Z`, WHITE, {o: .5}); }).join('')).join(''), 3) + k.blur(range(11).map(i => { const a = i / 10, x = 330 - a * 190 + d * 1.6, y = 40 + a * 250 + 24 * Math.sin(i * 1.7), r = (i % 2 ? -42 : 28) + 3 * Math.sin(t * .8 + i); return k.g({at: [x, y], turn: r}, P(`M${x} ${y}Q${x + 22} ${y - 40} ${x + 6} ${y - 84}Q${x - 22} ${y - 42} ${x} ${y}Z`, blend(G, K, .34), {o: .34})); }).join(''), 3.6); };
  const wall = t => k.kept(`sunlit ${G}`, () => R(0, 0, 360, 640, G) + range(26).map(i => k.halo(360 * hash(i), 640 * hash(i + 30), 60 + 90 * hash(i + 9), i % 2 ? blend(G, WHITE, .3) : blend(G, K, .1), .3)).join('') + k.specks(260, blend(G, K, .3), {o: .2, big: 1})) + light(t);
  const door = (x, y, w, h) => { const r = Math.min(w / 2, h); return `M${x} ${y + h}L${x} ${y + r}A${w / 2} ${r} 0 0 1 ${x + w} ${y + r}L${x + w} ${y + h}Z`; };
  const arch = (x, y, w, h, marks, {big} = {}) => big ? k.within(door(x, y, w, h), marks) : k.clip(x, y, w, h, marks, 3);
  return {...bench(k, {
    a: 'middle', size: 47, lead: .96, top: 98, rowSize: 27, ground: wall,
    slip: (x, y, w, h, {on, plate}) => k.raised(R(x, y, w, h, on ? Q : plate ? W : blend(W, G, .15), 3), {y: 4, b: 12, o: .13}),
    ink: on => on ? k.on(Q) : K, quiet: on => on ? k.on(Q) : k.CS, photo: arch,
    number: (x, y, n, size, on) => T(x, y + size * .36, n, size * 1.15, on ? k.on(Q) : Q, {a: 'middle', fit: 34}),
    behind: (y, q, t) => wall(t) + k.within(door(36, y - 8 + 300 * (1 - q), 288, 700), R(0, 0, 360, 640, Q) + k.g({o: .5}, light(t))), rad: 3,
    edge: null, label: (x, y, w, h, f) => R(x, y, w, h, f, 3), cut: 'plain', hi: (x, y, w, size, q = 1) => k.R(x, y + size * .13, w * q, 1.4, Q),
    arrive: (q, x, y, w, h, marks) => k.g({o: q, y: 26 * (1 - q)}, marks), toys: [W, Q, second, blend(Q, W, .5)],
  }), light, wall, door, arch};
}

const wear = furniture => k => { Object.assign(k, light(k)); Object.assign(k, craft(k)); return furniture(k); };
const shared = ({main, dark: N, light: G, second}, ground, more) => { const Q = firm(blend, main, G, 4.2); return {main, second, light: G, dark: N, N, G: ground, K: N, Q, ON: [WHITE, N], BIG: WHITE, S: blend(N, G, .26), B: blend(N, G, .5), W: blend(G, WHITE, .75), L: blend(ground, N, .16), CARD: blend(G, WHITE, .75), CK: N, CS: blend(N, WHITE, .26), CQ: Q, CP: Q, CL: blend(G, N, .18), hues: [Q, second, blend(N, G, .4), blend(Q, G, .5)], ...more}; };
export const {make, brush, piece, looks} = hands({fallback: DEFAULT, faces: facesFrom(FACES, ['Caveat', 'Karla'], WEIGHTS), looks: {
  prints: {inks: p => shared(p, blend(p.light, p.dark, .05)), tools: wear(prints)},
  film: {inks: p => { const N = blend(p.dark, '#000000', .45); return shared(p, p.light, {N, amber: '#F0A63C', CARD: N, CK: p.light, CS: blend(p.light, N, .24), CQ: p.main, CP: blend(p.main, p.light, .55), CL: blend(N, p.light, .25)}); }, tools: wear(film)},
  sunlit: {inks: p => shared(p, blend(p.light, p.main, .1)), tools: wear(sunlit)},
}});
