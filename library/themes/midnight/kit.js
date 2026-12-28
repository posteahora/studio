// Horror: stories for the dark, in three looks. The drawings are shared (library/_shared/calm), the furniture of a look is made by `bench`
// (craft.js); here are the colours, the faces and what is the look's own:
//
//   fog       a forest in the fog, a pale moon, narrow letters set wide apart
//   footage   the finder of an old camcorder: corners, a running time, letters of a display
//   clues     pictures and notes pinned to a dark wall under a lamp, a thread between them
import {hands, facesFrom, blend, clamp, contrast, glide, hash, part, range} from '/library/_shared/calm/hand.js';
import {bench, craft, firm} from '/library/_shared/calm/craft.js';
import {light} from '/library/_shared/calm/light.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#A5532B', dark: '#0D1217', light: '#DDE3E6', second: '#D9B36C'};
const WEIGHTS = {'Oswald': [500, 400], 'Old Standard TT': 400, 'PT Serif': 400, 'Special Elite': 400};
const FACES = {fog: [['Antonio', 500, .09], ['EB Garamond', 500, .005]], footage: [['VT323', 400, 0], ['VT323', 400, 0]], clues: [['Covered By Your Grace', 400, .005], ['Courier Prime', 700, -.05]]};
const WHITE = '#FFFFFF';

// ---------------------------------------------------------------- fog
function fog(k) {
  const {R, P, T, O, G, K, Q, S} = k, MIST = blend(G, k.light, .5);
  /** A row of firs, their feet at y: the farther, the paler. */
  const firs = (y, high, colour, seed, n = 9) => range(n).map(i => { const x = -20 + i * 400 / n + 24 * hash(seed + i), h = high * (.6 + .6 * hash(seed + i * 1.7)), w = h * .17; return P(`M${x} ${y - h}${range(6).map(j => { const v = y - h + (j + 1) * h / 6.4, u = w * (j + 1.3) / 6; return `L${x + u * .42} ${v - h * .05}L${x + u} ${v}`; }).join('')}L${x + 2} ${y - h * .06}L${x + 2} ${y}L${x - 2} ${y}L${x - 2} ${y - h * .06}${range(6).map(j => { const v = y - h + (6 - j) * h / 6.4, u = w * (6 - j + .3) / 6; return `L${x - u} ${v}L${x - u * .42} ${v - h * .05}`; }).join('')}Z`, colour); }).join('');
  const wood = (moon = null) => k.kept(`fog ${G} ${k.light} ${moon}`, () => k.fade(0, 0, 360, 640, [[0, G], [.55, blend(G, MIST, .5)], [1, G]]) + (moon ? k.halo(moon[0], moon[1], moon[2] * 2.1, k.light, .32) + O(...moon, blend(G, k.light, .8)) + k.within(`M${moon[0] - moon[2]} ${moon[1]}a${moon[2]} ${moon[2]} 0 1 1 ${2 * moon[2]} 0a${moon[2]} ${moon[2]} 0 1 1 ${-2 * moon[2]} 0Z`, [[-.3, -.2, .5], [.35, .1, .42], [-.05, .5, .4]].map(([x, y, r]) => k.halo(moon[0] + x * moon[2], moon[1] + y * moon[2], r * moon[2], G, .3)).join('')) : '') + firs(560, 210, blend(G, MIST, .66), 3, 10) + k.fade(0, 430, 360, 160, [[0, MIST, 0], [.7, MIST, .5], [1, MIST, .1]]) + firs(620, 210, blend(G, MIST, .3), 11, 8) + k.fade(0, 520, 360, 120, [[0, MIST, 0], [.6, MIST, .32], [1, G, .2]]) + firs(668, 190, G, 23, 7));
  /** A bank of fog on its way. */
  const drift = (t, y = 480, o = .3) => range(3).map(i => k.halo(60 + i * 130 + 26 * Math.sin(t * .35 + i * 2), y + 22 * i, 150, MIST, o)).join('');
  /** A picture that sinks into the dark at its edges. */
  const sunk = (x, y, w, h, marks) => k.clip(x, y, w, h, marks + k.fade(x, y, w, h, [[0, G, .85], [.2, G, 0], [.72, G, 0], [1, G, .9]]) + k.fade(x, y, w, h, [[0, G, .7], [.18, G, 0], [.82, G, 0], [1, G, .7]], {across: true}));
  /** Letters that come out of the dark, not in their order. */
  const risen = (x, y, s, size, colour, q, {a = 'middle', fit = 304} = {}) => { const w = k.wideOf(s, size), z = w > fit ? size * fit / w : size; let u = x - (a === 'middle' ? k.wideOf(s, z) / 2 : 0); return [...s].map((ch, i) => { const l = k.wideOf(ch, z), at = u; u += l; const o = clamp((q - hash(i * 3.3 + s.length) * .6) / .4); return ch === ' ' || o <= 0 ? '' : T(at, y, ch, z, colour, {o, fit: 200}); }).join(''); };
  return {...bench(k, {
    a: 'middle', size: 36, lead: 1.2, top: 104, up: true, rowSize: 23, ground: t => wood() + R(0, 0, 360, 640, G, 0, .34) + drift(t, 520, .22),
    letters: (x, y, s, size, colour, {i, t}) => risen(x, y, s, size, colour, part(t, .1 + i * .3, 1.1)),
    slip: (x, y, w, h, {on, plate}) => on ? R(x, y, w, h, Q) : plate ? R(x, y, w, h, G, 0, .86) + R(x, y, w, 1, k.second, 0, .8) + R(x, y + h - 1, w, 1, k.second, 0, .8) : k.fade(x, y, w, h, [[0, G, 0], [.2, G, .78], [.8, G, .78], [1, G, 0]], {across: true}) + k.fade(x + 20, y + h - 1, w - 40, 1, [[0, k.second, 0], [.5, k.second, .9], [1, k.second, 0]], {across: true}),
    ink: on => on ? k.on(Q) : K, quiet: on => on ? k.on(Q) : S, photo: sunk, number: (x, y, n, size, on) => T(x + 1, y + size * .36, n, size, on ? k.on(Q) : k.second, {a: 'middle', fit: 34}),
    behind: (y, q, t = 0) => wood([180, y + 128, 158]) + drift(t, y + 330, .4 * q), before: (y, q, t = 0) => k.fade(0, 540, 360, 100, [[0, G, 0], [1, G, .7 * q]]) + drift(t, 600, .3 * q),
    edge: [blend(k.light, WHITE, .3), 1], label: (x, y, w, h, f) => R(x, y, w, h, f), cut: 'plain', hi: (x, y, w, size, q = 1) => R(x, y + size * .24, w * q, 1.4, k.second),
    bar: (x, y, w, h, q, {on = false} = {}) => R(x, y, w, h, k.light, 0, .14) + R(x, y, w * q, h, on ? k.second : k.light, 0, on ? 1 : .6),
    col: (x, foot, w, h, q, {on = false} = {}) => k.fade(x, foot - h * q, w, h * q, [[0, on ? k.second : k.light, on ? 1 : .75], [1, on ? k.second : k.light, .12]]),
    ring: (x, y, r, q, {w = 20} = {}) => O(x, y, r, null, {stroke: k.L, sw: 1.4}) + (q > 0 ? P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: k.second, sw: w * .42}) : ''),
    arrive: (q, x, y, w, h, marks) => k.g({o: q}, marks), toys: [K, k.second, Q, MIST],
  }), wood, drift, sunk, risen};
}

// ---------------------------------------------------------------- a camcorder
function footage(k) {
  const {R, P, T, O, G, K, Q} = k, two = n => String(Math.floor(n)).padStart(2, '0');
  const grain = () => k.kept(`footage ${G} ${k.light}`, () => k.fade(0, 0, 360, 640, [[0, blend(G, k.light, .05)], [.5, blend(G, k.light, .13)], [1, blend(G, k.light, .03)]]) + k.specks(700, k.light, {o: .22, big: .7}) + k.mark(c => k.saved(c, () => { c.fillStyle = '#000000'; c.globalAlpha = .2; for (let y = 0; y < 640; y += 5) c.fillRect(0, y, 360, 1.8); })));
  /** What the finder shows round a picture: corners, the light of the record, the time. */
  const finder = (t, {foot = 604, clock = true} = {}) => P(`M18 78V54H42M318 54H342V78M342 ${foot - 24}V${foot}H318M42 ${foot}H18V${foot - 24}`, null, {stroke: K, sw: 2.2, cap: 'butt'}) + (t % 1.2 < .75 ? O(36, 72, 5.4, Q) : '') + (clock ? T(48, 78, 'REC', 20, K) + T(324, 78, `00:00:${two(7 + t)}:${two(t * 25 % 25)}`, 20, K, {a: 'end'}) : '');
  const box = (x, y, w, h, on = false) => on ? R(x, y, w, h, Q) : R(x, y, w, h, '#000000', 0, .82);
  const seen = (x, y, w, h, marks, {big} = {}) => { const l = big ? 18 : 11; return k.clip(x, y, w, h, marks) + P(`M${x - 5} ${y + l}V${y - 5}H${x + l}M${x + w - l} ${y - 5}H${x + w + 5}V${y + l}M${x + w + 5} ${y + h - l}V${y + h + 5}H${x + w - l}M${x + l} ${y + h + 5}H${x - 5}V${y + h - l}`, null, {stroke: K, sw: 1.8, cap: 'butt'}); };
  return {...bench(k, {
    x: 30, a: 'start', size: 47, lead: .9, top: 96, up: true, rowSize: 30, ground: t => grain() + finder(t),
    slip: (x, y, w, h, {on, plate}) => box(x, y, w, h, on) + (plate ? P(`M${x} ${y + 14}V${y}H${x + 14}M${x + w - 14} ${y + h}H${x + w}V${y + h - 14}`, null, {stroke: Q, sw: 2.4, cap: 'butt'}) : ''), ink: on => on ? k.on(Q) : K, quiet: on => on ? k.on(Q) : k.S, photo: seen,
    number: (x, y, n, size, on) => T(x, y + size * .32, two(n), size * 1.06, on ? k.on(Q) : Q, {a: 'middle', fit: 36}),
    behind: (y, q, t = 0) => grain() + k.halo(180, y + 170, 270 * q, k.light, .5) + finder(t), edge: [blend(k.light, WHITE, .4), 1.4], label: (x, y, w, h, f) => R(x, y, w, h, f), cut: 'plain',
    hi: (x, y, w, size, q = 1) => R(x, y + size * .12, w * q, 3, Q), bar: (x, y, w, h, q, {on = false} = {}) => range(Math.floor(w / 8)).map(i => R(x + i * 8, y, 5.6, h, on ? Q : K, 0, i * 8 / w < q ? 1 : .18)).join(''),
    col: (x, foot, w, h, q, {on = false} = {}) => range(Math.floor(h * q / 8)).map(i => R(x, foot - 6 - i * 8, w, 5.6, on ? Q : K, 0, on ? 1 : .7)).join(''),
    ring: (x, y, r, q, {w = 20} = {}) => O(x, y, r, null, {stroke: k.L, sw: w * .5, dash: [3, 4]}) + (q > 0 ? P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: Q, sw: w * .5, dash: [3, 4], cap: 'butt'}) : ''),
    arrive: (q, x, y, w, h, marks) => q < .3 ? k.g({x: 7}, marks) : marks, toys: [K, Q, k.B, k.second],
  }), grain, finder, box, seen, two};
}

// ---------------------------------------------------------------- a wall of clues
function clues(k) {
  const {R, P, O, G, K, Q, N, W, thread} = k;
  const wall = () => k.kept(`clues ${G} ${k.second}`, () => R(0, 0, 360, 640, G) + k.specks(900, '#000000', {o: .3, big: 1.3}) + k.specks(500, WHITE, {o: .1, big: 1.1, seed: 40}) + k.halo(180, 210, 400, k.second, .34) + k.fade(0, 0, 360, 640, [[0, '#000000', .3], [.3, '#000000', 0], [.7, '#000000', .1], [1, '#000000', .55]]) + k.outline(0, 0, 360, 640, blend(k.brown, '#000000', .5), 16, 0));
  const pin = (x, y, c = thread) => k.raised(O(x, y, 5.4, c), {y: 3, b: 4, o: .6}) + O(x - 1.6, y - 1.8, 1.7, WHITE, {o: .7});
  /** A thread between two pins: it hangs a little. */
  const tie = (a, b, q = 1, colour = thread) => q <= 0 ? '' : k.raised(k.D(range(19).map(i => { const u = i / 18; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + 7 * Math.sin(u * Math.PI)]; }), colour, 2, q, {cap: 'round'}), {y: 2, b: 3, o: .5});
  const note = (x, y, w, h, i = 0, turn = (hash(i + 6) - .5) * 3, colour = W) => k.sheetOf(x, y, w, h, colour, {seed: i, cut: 'plain', turn, shade: .5, deep: 4});
  const pinned = (x, y, w, h, marks, {i = 0, big, turn = big ? -1 : (hash(i + 4) - .5) * 6} = {}) => { const e = big ? 7 : 4; return k.g({at: [x + w / 2, y], turn}, k.raised(R(x, y, w, h, W), {y: 4, b: 11, o: .55}) + k.clip(x + e, y + e, w - 2 * e, h - 2 * e, marks) + pin(x + w / 2, y + 5)); };
  return {...bench(k, {
    a: 'middle', size: 45, lead: .98, top: 104, slipped: true, rowSize: 27, ground: wall,
    slip: (x, y, w, h, {i = 0, on, big, plate}) => note(x, y, w, h, i, big || plate ? 0 : undefined, on ? k.second : W) + pin(x + w / 2, y + 5), ink: on => on ? k.on(k.second) : N, quiet: on => on ? k.on(k.second) : k.CS, photo: pinned,
    number: (x, y, n, size) => k.words(k.big, x, y + size * .34, n, size * 1.1, Q, {a: 'middle', fit: 30}) + k.loop(x, y, size * .52, size * .52, Q, 1, 2.2, n),
    behind: (y, q) => wall() + k.g({o: q}, note(24, y - 14, 130, 170, 3, -5) + note(212, y - 26, 124, 150, 5, 6) + note(18, y + 210, 120, 160, 7, 4) + note(236, y + 190, 110, 180, 9, -5) + pin(88, y - 6) + pin(272, y - 18) + pin(76, y + 220) + pin(290, y + 200)) + tie([88, y - 6], [272, y - 18], q) + tie([88, y - 6], [76, y + 220], q) + tie([272, y - 18], [290, y + 200], q),
    edge: [W, 3.4], cut: 'plain', label: (x, y, w, h, f) => k.raised(R(x, y, w, h, f), {y: 2, b: 5, o: .4}), hi: (x, y, w, size, q = 1) => k.wavy(x, y + size * .16, w, Q, q, 3.2),
    bar: (x, y, w, h, q, {on = false} = {}) => R(x, y, w, h, k.L) + R(x, y, w * q, h, on ? Q : blend(k.K, G, .35)), col: (x, foot, w, h, q, {on = false} = {}) => h * q < 2 ? '' : k.raised(R(x, foot - h * q, w, h * q, on ? k.second : blend(W, G, .3)), {y: 2, b: 4, o: .4}),
    ring: (x, y, r, q, {w = 20} = {}) => O(x, y, r, null, {stroke: k.L, sw: w * .7}) + (q > 0 ? P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: k.second, sw: w * .7}) : ''),
    lean: 4, toys: [W, k.second, Q, blend(G, W, .3)],
  }), wall, pin, tie, note, pinned};
}

const wear = furniture => k => { Object.assign(k, light(k)); Object.assign(k, craft(k)); return furniture(k); };
const bright = (c, on, want = 4.6) => { let out = c; for (let i = 0; i < 10 && contrast(out, on) < want; i++) out = blend(out, WHITE, .12); return out; };
const dark = ({main, dark: N, light: l, second}, G, Q, more = {}) => ({main, second, light: l, dark: N, N, G, K: l, Q, ON: [WHITE, N], BIG: WHITE, S: blend(l, G, .26), B: blend(G, l, .45), W: blend(G, l, .1), L: blend(G, l, .24), CARD: N, CK: l, CS: blend(l, N, .24), CQ: second, CP: second, CL: blend(N, l, .3), night: true, hues: [second, l, blend(G, l, .45), bright(main, G, 3)], ...more});
export const {make, brush, piece, looks} = hands({fallback: DEFAULT, faces: facesFrom(FACES, ['Antonio', 'EB Garamond'], WEIGHTS), looks: {
  fog: {inks: p => dark(p, p.dark, p.second), tools: wear(fog)},
  footage: {inks: p => dark(p, blend(p.dark, '#000000', .2), p.second, {K: blend(p.light, WHITE, .5), CARD: '#050607', CK: blend(p.light, WHITE, .5)}), tools: wear(footage)},
  clues: {inks: p => { const brown = '#5A4630', W = blend(p.light, '#F6EEDC', .6), G = blend(blend(p.dark, brown, .42), WHITE, .03), Q = firm(blend, p.main, W, 4.4); return dark(p, G, Q, {brown, thread: bright(p.main, G, 2.6), K: W, W, S: blend(W, G, .24), CARD: W, CK: p.dark, CS: blend(p.dark, W, .3), CQ: Q, CP: Q, CL: blend(W, p.dark, .22), hues: [p.second, W, blend(W, G, .5), bright(p.main, G, 3)]}); }, tools: wear(clues)},
}});
