// Signal: light on dark glass, in three looks. The drawings are shared (library/_shared/calm), the furniture of a look is made by `bench`
// (craft.js); here are the colours, the faces and what is the look's own:
//
//   bridge     the interface of a ship: panels with a cut corner in thin lit lines, scales, corner marks
//   terminal   a console at night: one colour of light on black, frames of lines, a block that blinks after the words
//   coast      a low sun over the sea, letters of neon, dark plates with a bright edge
import {hands, facesFrom, blend, contrast, glide, hash, part, range, PI} from '/library/_shared/calm/hand.js';
import {bench, craft} from '/library/_shared/calm/craft.js';
import {light} from '/library/_shared/calm/light.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#1C8CA8', dark: '#07131A', light: '#E4F1F3', second: '#F2B35A'};
const WEIGHTS = {'Orbitron': [700, 500], 'Exo 2': [600, 500], 'Space Grotesk': 500, 'Space Mono': 400};
const FACES = {bridge: [['Oxanium', 500, -.015], ['Share Tech Mono', 400, -.01]], terminal: [['JetBrains Mono', 700, -.05], ['JetBrains Mono', 500, -.05]], coast: [['Tilt Neon', 400, 0], ['Saira', 500, 0]]};
const WHITE = '#FFFFFF';
/** A panel whose upper left and lower right corners are cut off by c. */
const chamfer = (x, y, w, h, c) => { const n = Math.min(c, w / 3, h / 3); return `M${x + n} ${y}L${x + w} ${y}L${x + w} ${y + h - n}L${x + w - n} ${y + h}L${x} ${y + h}L${x} ${y + n}Z`; };
/** Four corner marks round a field. */
const corners = (k, x, y, w, h, colour, l = 14, sw = 2) => k.P(`M${x} ${y + l}V${y}H${x + l}M${x + w - l} ${y}H${x + w}V${y + l}M${x + w} ${y + h - l}V${y + h}H${x + w - l}M${x + l} ${y + h}H${x}V${y + h - l}`, null, {stroke: colour, sw, cap: 'butt'});

// ---------------------------------------------------------------- an interface
function bridge(k) {
  const {R, P, O, G, K, Q, L, second} = k;
  const deck = () => k.kept(`bridge ${G} ${Q}`, () => R(0, 0, 360, 640, G) + k.halo(180, 250, 400, k.main, .34) + range(16).map(j => range(9).map(i => R(19 + i * 40, 19 + j * 40, 1.6, 1.6, Q, 0, .3)).join('')).join('') + corners(k, 13, 60, 334, 548, Q, 18, 1.4));
  const plate = (x, y, w, h, {on = false, o = 1} = {}) => P(chamfer(x, y, w, h, 12), on ? Q : blend(G, Q, .15), {o}) + P(chamfer(x, y, w, h, 12), null, {stroke: on ? Q : blend(G, Q, .62), sw: 1.3}) + (on ? '' : R(x + 16, y - 1, Math.min(44, w * .3), 3, Q));
  /** A round scale: r its size, q of its ticks lit. */
  const scale = (x, y, r, q = 1, n = 60, colour = Q) => k.mark(c => k.saved(c, () => { c.lineWidth = 1.6; for (let i = 0; i < n; i++) { const a = i / n * PI * 2 - PI / 2, l = i % 5 ? 5 : 10; c.globalAlpha = i / n < q ? 1 : .22; c.strokeStyle = colour; c.beginPath(); c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); c.lineTo(x + Math.cos(a) * (r + l), y + Math.sin(a) * (r + l)); c.stroke(); } }));
  const framed = (x, y, w, h, marks, {big} = {}) => k.clip(x, y, w, h, marks) + corners(k, x - 4, y - 4, w + 8, h + 8, Q, big ? 20 : 11, big ? 2.2 : 1.7);
  return {...bench(k, {
    x: 30, a: 'start', size: 37, lead: 1.1, top: 104, rowSize: 24, ground: deck, room: 264,
    slip: (x, y, w, h, {on, plate: over}) => plate(x, y, w, h, {on, o: over ? .92 : 1}), ink: on => on ? k.on(Q) : K, quiet: on => on ? k.on(Q) : k.S, photo: framed,
    number: (x, y, n, size, on) => k.T(x, y + size * .34, String(n).padStart(2, '0'), size * .84, on ? k.on(Q) : Q, {a: 'middle', fit: 34}),
    behind: (y, q) => deck() + k.g({o: q}, k.halo(180, y + 170, 260, Q, .42) + O(180, y + 170, 176, null, {stroke: Q, sw: 1, o: .5}) + scale(180, y + 170, 184, q, 90)),
    edge: [blend(Q, WHITE, .4), 1.6], label: (x, y, w, h, f) => P(chamfer(x, y, w, h, 8), f), cut: 'plain',
    hi: (x, y, w, size, q = 1) => R(x, y + size * .2, w * q, 1.6, Q) + R(x, y + size * .2 - 2, Math.min(18, w * q), 5, Q),
    ring: (x, y, r, q, {w = 20} = {}) => scale(x, y, r + w / 2 - 6, q, 72) + O(x, y, r - w / 2 + 2, null, {stroke: L, sw: 1}),
    bar: (x, y, w, h, q, {on = false} = {}) => { const n = Math.max(6, Math.floor(w / 9)); return range(n).map(i => R(x + i * w / n, y, w / n - 2.4, h, on ? Q : blend(G, Q, .72), 0, i / n < q ? 1 : .2)).join(''); },
    col: (x, foot, w, h, q, {on = false} = {}) => k.fade(x, foot - h * q, w, h * q, [[0, on ? Q : k.B], [1, on ? Q : k.B, .25]]) + (h * q > 2 ? R(x, foot - h * q - 2, w, 2.4, on ? blend(Q, WHITE, .5) : Q) : ''),
    arrive: (q, x, y, w, h, marks) => k.clip(x - 12 + (w + 24) * (1 - q) / 2, y - 14, (w + 24) * q, h + 28, marks), toys: [blend(G, Q, .5), second, Q, blend(G, WHITE, .3)],
  }), deck, field: plate, scale, framed, corners: (...a) => corners(k, ...a)};
}

// ---------------------------------------------------------------- a console
function terminal(k) {
  const {R, P, T, M, G, K, Q, L, second} = k;
  const lines = c => k.mark(x => k.saved(x, () => { x.fillStyle = c; x.globalAlpha = .05; for (let y = 0; y < 640; y += 4) x.fillRect(0, y, 360, 1.6); }));
  const screen = () => k.kept(`terminal ${G} ${Q}`, () => R(0, 0, 360, 640, G) + k.halo(180, 300, 420, Q, .13) + lines(Q) + R(0, 62, 360, 1.2, Q, 0, .4) + [0, 1, 2].map(i => R(22 + i * 17, 42, 9, 9, Q, 0, i ? .35 : 1)).join('') + M(338, 51, '~/reel', 14, Q, {a: 'end'}));
  const box = (x, y, w, h, {on = false} = {}) => on ? R(x, y, w, h, Q) : R(x, y, w, h, blend(G, Q, .05)) + k.outline(x, y, w, h, blend(G, Q, .75), 1.4, 0);
  const cursor = (x, y, size, t = 0) => t % 1 < .55 ? R(x, y - size * .78, size * .52, size, Q) : '';
  const framed = (x, y, w, h, marks, {big} = {}) => k.clip(x, y, w, h, marks) + k.outline(x - (big ? 5 : 3.5), y - (big ? 5 : 3.5), w + (big ? 10 : 7), h + (big ? 10 : 7), Q, 1.4, 0);
  return {...bench(k, {
    x: 26, a: 'start', size: 33, lead: 1.16, top: 98, rowSize: 21, ground: screen, room: 268,
    slip: (x, y, w, h, {on}) => box(x, y, w, h, {on}), ink: on => on ? k.on(Q) : K, quiet: on => on ? k.on(Q) : k.S, photo: framed,
    letters: (x, y, s, size, colour, {i, t}) => { const n = Math.floor((Math.max(0, t - .04) - i * .3) * 26), seen = s.slice(0, Math.max(0, n)); return T(x, y, seen, size, colour, {of: s, fit: 268}) + (n >= 0 && n < s.length + 40 ? cursor(x + k.wideOf(seen, size) + 3, y, size, t) : ''); },
    number: (x, y, n, size, on) => T(x, y + size * .34, `[${n}]`, size * .74, on ? k.on(Q) : Q, {a: 'middle', fit: 40}),
    behind: (y, q) => screen() + k.g({o: q * .5}, range(14).map(j => range(3).map(i => M(18 + i * 116, y - 20 + j * 34, ['> import', 'cut 00:14', '{ ok }', '# hook', 'render()', '+ sound'][(j * 5 + i * 2) % 6], 15, Q, {o: .25 + .5 * hash(j * 3 + i)})).join('')).join('')),
    edge: [Q, 2.4], label: (x, y, w, h, f) => R(x, y, w, h, f), cut: 'plain', hi: (x, y, w, size, q = 1) => R(x - 3, y - size * .8, (w + 6) * q, size * 1.06, blend(G, Q, .4)),
    bar: (x, y, w, h, q, {on = false} = {}) => k.outline(x, y, w, h, blend(G, Q, .6), 1.2, 0) + (q > 0 ? R(x + 3, y + 3, (w - 6) * q, h - 6, on ? Q : blend(G, Q, .55)) : ''),
    col: (x, foot, w, h, q, {on = false} = {}) => range(Math.floor(h * q / 9)).map(i => R(x, foot - 7 - i * 9, w, 6.6, on ? Q : blend(G, Q, .5))).join(''),
    ring: (x, y, r, q, {w = 20} = {}) => range(40).map(i => { const a = i / 40 * PI * 2; return k.g({at: [x, y], turn: a * 180 / PI}, R(x - 2.6, y - r - w * .4, 5.2, w * .8, Q, 0, i / 40 < q ? 1 : .2)); }).join(''),
    arrive: (q, x, y, w, h, marks) => k.clip(x - 8, y - 10, (w + 16), (h + 20) * Math.ceil(q * 6) / 6, marks), toys: [blend(G, Q, .5), Q, blend(G, Q, .75), second],
  }), screen, box, cursor, framed};
}

// ---------------------------------------------------------------- the coast at dusk
function coast(k) {
  const {R, P, O, G, K, Q, second, main} = k, HOT = blend(second, WHITE, .3);
  /** The sun in slices, thinner and thinner towards the sea. */
  const sun = (x, y, r, foot = y + r * .62) => k.halo(x, y, r * 2, second, .4) + range(9).map(i => { const a = y - r + (i ? (i + 1) * r * .2 : 0), b = y - r + (i + 2) * r * .2 - i * r * .018 - (i ? 1 : 0); const top = i ? a : y - r; return b <= top || top > foot ? '' : k.clip(x - r, top, 2 * r, Math.min(b, foot) - top, k.within(`M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}Z`, k.fade(x - r, y - r, 2 * r, 2 * r, [[0, HOT], [1, blend(second, main, .75)]]))); }).join('');
  /** A palm: a bent trunk and seven leaves. */
  const palm = (x, y, h, way, colour) => { const [tx, ty] = [x + way * h * .16, y - h]; return P(`M${x - 4} ${y}Q${x + way * h * .02} ${y - h * .55} ${tx - 1.6} ${ty}L${tx + 1.6} ${ty}Q${x + way * h * .02 + 6} ${y - h * .55} ${x + 5} ${y}Z`, colour) + range(7).map(i => { const a = -PI + i * PI / 6, l = h * (.36 + .06 * (i % 2)), ex = tx + Math.cos(a) * l, ey = ty + Math.sin(a) * l * .5 + l * .34, mx = tx + Math.cos(a) * l * .55, my = ty + Math.sin(a) * l * .62 - l * .16; return P(`M${tx} ${ty}Q${mx} ${my} ${ex} ${ey}Q${mx + 2} ${my + l * .17} ${tx} ${ty + 3}Z`, colour); }).join(''); };
  const sky = (low = 470, r = 104, at = 180) => k.kept(`coast ${G} ${main} ${second} ${low} ${r} ${at}`, () => k.fade(0, 0, 360, low, [[0, G], [.5, blend(G, main, .42)], [1, blend(main, second, .5)]]) + sun(at, low - r * .55, r, low) + k.fade(0, low, 360, 640 - low, [[0, blend(main, second, .3)], [.3, blend(G, main, .5)], [1, G]]) + range(9).map(i => R(at - (60 - i * 5), low + 7 + i * 13, 120 - i * 10, 1.8, HOT, 0, .7 - i * .06)).join('') + palm(14, 640, 640 - low + 150, 1, G) + palm(348, 640, 640 - low + 104, -1, G));
  const lit = (x, y, w, h, colour = Q, r = 10) => k.glow(k.outline(x, y, w, h, blend(colour, WHITE, .35), 2, r), colour, 5);
  const sign = (x, y, w, h, {on = false} = {}) => R(x, y, w, h, on ? Q : blend(G, main, .14), 10, on ? 1 : .93) + (on ? '' : lit(x, y, w, h));
  const framed = (x, y, w, h, marks, {i = 0} = {}) => k.clip(x, y, w, h, marks, 10) + lit(x, y, w, h, i % 2 ? blend(main, WHITE, .3) : Q);
  const neon = (x, y, s, size, colour = Q, o = {}) => k.glow(k.T(x, y, s, size, blend(colour, WHITE, .62), o), colour, 6);
  return {...bench(k, {
    a: 'middle', size: 41, lead: 1.08, top: 100, rowSize: 25, ground: () => sky(556, 82) + R(0, 330, 360, 310, G, 0, .26), slip: (x, y, w, h, {on}) => sign(x, y, w, h, {on}), ink: on => on ? k.on(Q) : K, quiet: on => on ? k.on(Q) : k.S, photo: framed,
    letters: (x, y, s, size, colour, {a, i}) => neon(x, y, s, size, i % 2 ? blend(main, WHITE, .3) : Q, {a, fit: 268}), rad: 10,
    number: (x, y, n, size, on) => on ? k.T(x, y + size * .34, n, size, k.on(Q), {a: 'middle', fit: 34}) : neon(x, y + size * .34, n, size, Q, {a: 'middle', fit: 34}),
    behind: (y, q) => sky(600, 100, 180) + k.g({o: q}, k.fade(0, 0, 360, 600, [[0, G], [.55, blend(G, main, .5)], [1, blend(main, second, .55)]]) + sun(180, y + 170, 172 * q, 640) + palm(16, 640, 300, 1, G) + palm(346, 640, 240, -1, G)),
    edge: [HOT, 2], label: (x, y, w, h, f) => R(x, y, w, h, f, h / 2), hi: (x, y, w, size, q = 1) => k.glow(R(x, y + size * .2, w * q, 3, blend(Q, WHITE, .5), 2), Q, 5),
    bar: (x, y, w, h, q, {on = false} = {}) => R(x, y, w, h, blend(G, main, .4), h / 2) + (q > 0 ? k.glow(R(x, y, Math.max(h, w * q), h, on ? Q : blend(main, WHITE, .25), h / 2), on ? Q : main, on ? 5 : 2) : ''),
    col: (x, foot, w, h, q, {on = false} = {}) => h * q < 3 ? '' : k.fade(x, foot - h * q, w, h * q, on ? [[0, HOT], [1, blend(second, main, .6)]] : [[0, blend(main, WHITE, .2)], [1, blend(G, main, .6)]]),
    ring: (x, y, r, q, {w = 20} = {}) => O(x, y, r, null, {stroke: blend(G, main, .5), sw: w * .6}) + (q > 0 ? k.glow(P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: Q, sw: w * .6}), Q, 6) : ''),
    arrive: (q, x, y, w, h, marks) => k.g({y: 26 * (1 - q), o: q}, marks), toys: [blend(G, main, .6), second, Q, blend(main, WHITE, .3)],
  }), sky, sun, sign, lit, framed, neon, palm};
}

const wear = furniture => k => { Object.assign(k, light(k)); Object.assign(k, craft(k)); return furniture(k); };
/** A colour made lighter until it reads on the dark ground. */
const bright = (c, on, want = 5) => { let out = c; for (let i = 0; i < 10 && contrast(out, on) < want; i++) out = blend(out, WHITE, .14); return out; };
const night = ({main, dark: G, light: l, second}, Q, more = {}) => { const K = blend(l, WHITE, .35); return {main, second, light: l, dark: G, N: G, G, K, Q, ON: [G, WHITE], BIG: WHITE, S: blend(K, G, .28), B: blend(G, Q, .4), W: blend(G, Q, .15), L: blend(G, Q, .32), CARD: blend(G, Q, .13), CK: K, CS: blend(K, G, .24), CQ: Q, CP: Q, CL: blend(G, Q, .4), night: true, hues: [Q, blend(G, Q, .55), second, K], ...more}; };
export const {make, brush, piece, looks} = hands({fallback: DEFAULT, faces: facesFrom(FACES, ['Oxanium', 'Share Tech Mono'], WEIGHTS), looks: {
  bridge: {inks: p => night(p, bright(p.main, p.dark, 6.4)), tools: wear(bridge)},
  terminal: {inks: p => { const G = blend(p.dark, '#000000', .35), Q = bright(p.second, G, 8); return night({...p, dark: G}, Q, {K: blend(Q, WHITE, .5), CK: blend(Q, WHITE, .5), hues: [Q, blend(G, Q, .5), blend(Q, WHITE, .6), blend(G, Q, .28)]}); }, tools: wear(terminal)},
  coast: {inks: p => night(p, bright(p.second, p.dark, 7), {hues: [p.second, blend(p.main, WHITE, .2), blend(p.main, p.dark, .4), blend(p.light, p.main, .3)], L: blend(p.dark, p.main, .5), B: blend(p.dark, p.main, .7), CARD: blend(p.dark, p.main, .13)}), tools: wear(coast)},
}});
