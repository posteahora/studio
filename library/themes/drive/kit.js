// Drive: the calm screens of a new car, in three looks. The drawings are shared by the calm themes (library/_shared/calm); here are the
// colours, the faces and the furniture of each look:
//
//   panel       a light map with its streets and one route; white cards with a soft shadow stand on it, thin figures
//   nightlight  almost black: one line of light, and the picture opens along it
//   showroom    the picture fills the frame, a short title in the middle, facts in a row and two buttons at its foot
import {hands, facesFrom, blend, contrast, glide, mix, part, range, soft, FOOT} from '/library/_shared/calm/hand.js';
import {light} from '/library/_shared/calm/light.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#2C6BED', dark: '#07090D', light: '#ECEEF1', second: '#8FC2FF'};
const WEIGHTS = {'Outfit': 300, 'Figtree': 500, 'Jost': 300, 'Work Sans': 400, 'Onest': [400, 500], 'Red Hat Display': 400, 'DM Sans': 400};
const FACES = {panel: [['Geist', 400, -.035], ['Geist', 400, -.01]], nightlight: [['Urbanist', 300, -.02], ['Urbanist', 400, 0]], showroom: [['Albert Sans', 500, -.02], ['Albert Sans', 400, 0]]};
const WHITE = '#FFFFFF';

/** Streets of no town in particular: [from, to] of the wide and of the narrow ones, and the way the route takes. */
const WIDE_STREETS = [[-10, 40, 370, 10], [-10, 250, 370, 196], [-10, 330, 370, 290], [60, -10, 96, 420], [150, -10, 196, 420], [262, -10, 300, 420]], LANES = [[20, -10, 40, 420], [110, -10, 140, 420], [232, -10, 250, 420], [330, -10, 352, 420], [-10, 206, 370, 150], [-10, 292, 370, 246], [-10, 130, 370, 92], [-10, 378, 370, 350]];

function panel(k) {
  const {R, T, M, P, O, D, G, K, S, Q, L, W} = k;
  /** The map from edge to edge; it moves a little, as a map in a car does. */
  const map = (t = 0) => k.g({y: -6 * Math.min(4, t), s: 1.04}, k.mark(c => { c.fillStyle = blend(G, K, .035); c.fillRect(-20, -20, 420, 720); c.save(); c.scale(1, 1.62); const fill = (d, colour) => { c.fillStyle = colour; c.fill(new Path2D(d)); }; fill('M-20 150C70 120 90 220 190 200S330 90 390 120V60C300 40 250 130 170 140S60 60 -20 90Z', blend(blend(G, Q, .16), WHITE, .1)); fill('M210 260L330 236L372 330L250 352Z', blend(G, '#7DBB7A', .28)); c.lineCap = 'round'; for (const [streets, colour, w] of [[LANES, blend(G, WHITE, .6), 4], [WIDE_STREETS, WHITE, 8.5]]) { c.strokeStyle = colour; c.lineWidth = w; c.beginPath(); for (const [x, y, x2, y2] of streets) { c.moveTo(x, y); c.lineTo(x2, y2); } c.stroke(); } c.restore(); }));
  const route = (points, q = 1) => D(points, WHITE, 11, q, {cap: 'round'}) + D(points, Q, 6.5, q, {cap: 'round'});
  const stop = (x, y, s = '') => k.raised(O(x, y, 15, Q), {y: 2, b: 4, o: .3}) + (s === '' ? O(x, y, 6, WHITE) : T(x, y + 6, s, 17, k.on(Q), {a: 'middle', fit: 20, weight: 600}));
  const card = (x, y, w, h, r = 16) => k.raised(R(x, y, w, h, W, r), {y: 6, b: 16, o: .14});
  /** The sign of a turn, on its blue square. */
  const turn = (x, y, s = 54) => k.g({x, y, s: s / 54}, R(0, 0, 54, 54, Q, 14) + P('M18 40V28Q18 19 27 19H38M32 12L39 19L32 26', null, {stroke: k.on(Q), sw: 4}));
  const WAY = [[96, 660], [84, 560], [150, 520], [262, 548], [290, 500]];
  return {
    size: 36, lead: 1.06, rad: 12, pad: 18, map, route, stop, card, turn,
    ground: t => map(t) + route(WAY, glide(part(t, .2, 1.4))),
    title: (t, s, {size = k.size, y = 106, room = 260} = {}) => k.in(t, .04, k.head(34, y + size * .84, s, size, K, {room})),
    page(t, {title = '', photo: i = null, share = .4, size = k.size} = {}) {
      const top = 88, y0 = title ? 106 + k.tall(title, size, 260) + 12 : 108, py = i === null ? 0 : Math.round(640 * (1 - share)), foot = i === null ? 482 : Math.min(482, py - 16);
      return {m: k.ground(t) + (i === null ? '' : k.shown(t, .05, i, 0, py, 360, 640 - py)) + card(16, top, 296, foot + 14 - top) + (title ? k.title(t, title, {size}) : ''), x: 34, y: y0, w: 260, h: foot - y0, ax: 34, a: 'start'};
    },
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const y = Math.round(640 * (1 - share)), y0 = title ? 106 + k.tall(title, size, 260) + 10 : 108, q = glide(part(t, 0, .6));
      return {m: map(t) + k.window(0, y, 360, 640 - y, q) + k.g({o: q}, card(16, 88, 296, y - 14 - 88)) + (title ? k.title(Math.max(0, t - .3), title, {size}) : ''), x: 34, y: y0, w: 260, h: y - 28 - y0, ax: 34, a: 'start', win: [0, y, 360, 640 - y]};
    },
    row(x, y, w, h, {n, head, sub, value, on: lit = false, q = 1}) {
      const l = n === undefined ? x : x + 44, base = y + h / 2 + (sub ? -2 : 9), room = w - (l - x) - (value ? 92 : 0);
      return (n === undefined ? '' : O(x + 16, y + h / 2, 16, Q) + T(x + 16, y + h / 2 + 6.5, n, 18, k.on(Q), {a: 'middle', fit: 22, weight: 600})) + T(l, base, head, 25, K, {fit: room, weight: 500}) + (sub ? M(l, base + 23, sub, 18, S, {fit: room}) : '') + (value ? M(x + w, base, value, 21, lit ? Q : S, {a: 'end', fit: 88}) : '') + k.rule(x, y + h, w, q);
    },
    panel: (x, y, w, h, {on: lit = false} = {}) => R(x, y, w, h, lit ? Q : blend(W, G, .8), 12),
    tag(x, y, s, size = 18, {f = Q, c, a = 'start', room = 260} = {}) { const z = k.sized(s, size, room - size * 1.4, k.small), w = k.wide(s, z, k.small) + size * 1.4, l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x; return R(l, y - size * 1.2, w, size * 1.72, f, size * .5) + M(l + w / 2, y - size * .02, s, z, c ?? k.on(f), {a: 'middle', fit: w, weight: 500}); },
    /** The scale of a figure: three quarters of a round, q of it lit. */
    arcs: (x, y, r, q) => P(k.arc(x, y, r, -.36, .36), null, {stroke: L, sw: 9}) + (q > 0 ? P(k.arc(x, y, r, -.36, -.36 + .72 * Math.min(1, q)), null, {stroke: Q, sw: 9}) : ''),
    ring: (x, y, r, q, {w = 20} = {}) => O(x, y, r, null, {stroke: L, sw: w * .55}) + (q > 0 ? P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: Q, sw: w * .55}) : ''),
    bar: (x, y, w, h, q, {i = 0, on: lit = false} = {}) => R(x, y, w, h, L, h / 2) + R(x, y, w * q, h, lit ? Q : k.hues[(i + 1) % k.hues.length], h / 2),
    col: (x, foot, w, h, q, {on: lit = false} = {}) => R(x, foot - h * q, w, h * q, lit ? Q : k.B, Math.min(7, w / 3)),
    pic: (i, x, y, w, h) => k.clip(x, y, w, h, k.photo(i, x, y, w, h), 12),
    cardOf: (x, y, w, h) => card(x, y, w, h),
    arrive: (q, x, y, w, h, marks) => k.g({y: 26 * (1 - q), o: Math.min(1, q * 1.5)}, marks),
  };
}

function nightlight(k) {
  const {R, T, M, P, O, G, K, S, Q, B} = k;
  /** The line of light, q of it from its middle. */
  const beam = (x, y, w, q = 1) => q <= 0 ? '' : k.glow(k.glow(R(x + w * (1 - q) / 2, y - 1.4, w * q, 2.8, blend(Q, WHITE, .72), 1.4), Q, 6), blend(Q, G, .2), 18);
  const cabin = () => R(0, 0, 360, 640, G) + k.halo(180, 350, 380, blend(G, Q, .26), .85);
  /** A picture that opens along the line of light, upwards or downwards. */
  const lit = (t, a, i, y, h, up = false) => { const q = glide(part(t, a, .8)); return (q <= 0 ? '' : k.clip(0, up ? y - h * q : y, 360, h * q, k.photo(i, 0, up ? y - h : y, 360, h, 1.08 - .08 * soft(part(t, a, 3)))) + k.fade(0, up ? y - h * q : y, 360, h * q, up ? [[0, G, .5], [1, G, .12]] : [[0, G, .08], [.55, G, .16], [1, G, .72]])) + beam(0, y, 360, glide(part(t, Math.max(0, a - .25), .5))); };
  const shade = (y, o = .92) => k.fade(0, y, 360, 640 - y, [[0, G, 0], [.24, G, o * .86], [1, G, o]]);
  return {
    size: 38, lead: 1.1, rad: 10, pad: 6, stroke: 1.9, beam, cabin, lit, shade,
    ground: t => cabin() + beam(0, 566, 360, glide(part(t, .1, .9))) + k.fade(0, 566, 360, 74, [[0, Q, .13], [1, G, 0]]),
    title: (t, s, {size = k.size, y = 100, room = 268} = {}) => k.in(t, .04, k.head(162, y + size * .84, s, size, K, {room, a: 'middle'})),
    page(t, {title = '', photo: i = null, share = .4, size = k.size} = {}) {
      const y0 = title ? 100 + k.tall(title, size) + 16 : 104, py = i === null ? 0 : Math.round(640 * (1 - share)), foot = i === null ? 510 : Math.min(FOOT, py - 22);
      return {m: (i === null ? k.ground(t) : cabin() + lit(t, .25, i, py, 640 - py)) + (title ? k.title(t, title, {size}) : ''), x: 28, y: y0, w: 268, h: foot - y0, ax: 162, a: 'middle'};
    },
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const y = Math.round(640 * (1 - share)), y0 = title ? 100 + k.tall(title, size) + 14 : 104, q = glide(part(t, 0, .6));
      return {m: cabin() + k.window(0, y, 360, 640 - y, q) + beam(0, y, 360, q) + (title ? k.title(Math.max(0, t - .3), title, {size}) : ''), x: 28, y: y0, w: 268, h: y - 20 - y0, ax: 162, a: 'middle', win: [0, y, 360, 640 - y]};
    },
    rule: (x, y, w, q = 1, colour = B) => R(x, y - .7, w * q, 1.4, colour),
    row(x, y, w, h, {n, head, sub, value, on, q = 1}) {
      const l = n === undefined ? x : x + 38, base = y + h / 2 + (sub ? -3 : 7), room = w - (l - x) - (value ? 96 : 0);
      return (n === undefined ? '' : T(x, base, n, 30, Q)) + T(l, base, head, 28, K, {fit: room}) + (sub ? M(l, base + 24, sub, 18, S, {fit: room}) : '') + (value ? T(x + w, base, value, 26, on ? Q : K, {a: 'end', fit: 92}) : '') + k.rule(x, y + h - 4, w, q);
    },
    panel: (x, y, w, h, {on = false} = {}) => R(x, y, w, h, on ? Q : blend(G, Q, .13), 10) + (on ? '' : k.g({}, P(`M${x + 10} ${y + .7}H${x + w - 10}`, null, {stroke: blend(G, Q, .5), sw: 1.2}))),
    tag(x, y, s, size = 18, {f = Q, c, a = 'start', room = 268} = {}) { const z = k.sized(s, size, room - size * 1.3, k.small), w = k.wide(s, z, k.small) + size * 1.3, l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x; return R(l, y - size * 1.16, w, size * 1.66, f, size) + M(l + w / 2, y, s, z, c ?? k.on(f), {a: 'middle', fit: w, weight: 500}); },
    hi: (x, y, w, size, q = 1) => beam(x, y + size * .24, w, q),
    ring: (x, y, r, q, {w = 20} = {}) => O(x, y, r, null, {stroke: B, sw: 2}) + (q > 0 ? k.glow(P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: blend(Q, WHITE, .5), sw: Math.min(6, w * .3)}), Q, 9) : ''),
    bar: (x, y, w, h, q, {on = false} = {}) => R(x, y + h / 2 - 1, w, 2, B) + (on ? beam(x, y + h / 2, w * q, q > 0 ? 1 : 0) : R(x, y + h / 2 - 2, w * q, 4, S, 2)),
    col: (x, foot, w, h, q, {on = false} = {}) => k.fade(x, foot - h * q, w, h * q, on ? [[0, Q], [1, Q, .25]] : [[0, B], [1, B, .3]]) + (q > 0 ? on ? beam(x, foot - h * q, w) : R(x, foot - h * q - 1, w, 2, S) : ''),
    pic: (i, x, y, w, h) => k.clip(x, y, w, h, k.photo(i, x, y, w, h), 8),
    cardOf: (x, y) => shade(y - 34) + beam(28, y - 1, 268),
    arrive: (q, x, y, w, h, marks) => k.g({y: 18 * (1 - q), o: q}, marks),
  };
}

function showroom(k) {
  const {R, T, M, G, K, S, Q, N, W, L} = k;
  const studio = () => k.fade(0, 0, 360, 640, [[0, blend(G, WHITE, .4)], [.7, blend(G, K, .07)], [1, blend(G, K, .2)]]);
  const foot = (y = 330, o = .82) => k.fade(0, y, 360, 640 - y, [[0, N, 0], [.26, N, o * .76], [1, N, o]]);
  /** The light over the upper part of a picture, where the title stands. */
  const veil = h => k.fade(0, 0, 360, h, [[0, blend(G, WHITE, .5), .96], [.74, blend(G, WHITE, .5), .88], [1, blend(G, WHITE, .5), 0]]);
  const full = (i, t = 0) => k.photo(i, 0, 0, 360, 640, 1.08 - .08 * soft(part(t, 0, 3.4)));
  const button = (x, y, w, s, main = true) => R(x, y, w, 44, main ? WHITE : '#FFFFFF44', 6) + T(x + w / 2, y + 29, s, 20, main ? N : WHITE, {a: 'middle', fit: w - 16});
  /** The speaker without the room, on the studio's light ground; y is where the head begins. */
  const stands = (y, q = 1, chin) => k.g({o: q}, studio()) + k.stood(y, q, chin);
  return {
    size: 35, lead: 1.1, rad: 6, pad: 6, studio, foot, veil, full, button, stands,
    ground: () => studio() + k.fade(0, 540, 360, 100, [[0, blend(G, K, .16)], [1, blend(G, K, .34)]]),
    title: (t, s, {size = k.size, y = 100, room = 268} = {}) => k.in(t, .04, k.head(162, y + size * .84, s, size, K, {room, a: 'middle'})),
    page(t, {title = '', photo: i = null, share = .4, size = k.size} = {}) {
      const y0 = title ? 100 + k.tall(title, size) + 14 : 104, py = i === null ? 0 : Math.round(640 * (1 - share)), low = i === null ? 516 : Math.min(FOOT, py - 14);
      return {m: (i === null ? k.ground(t) : k.photo(i, 0, 0, 360, 640, 1.08 - .08 * soft(part(t, 0, 3.4))) + veil(py + 70)) + (title ? k.title(t, title, {size}) : ''), x: 28, y: y0, w: 268, h: low - y0, ax: 162, a: 'middle'};
    },
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const y = Math.round(640 * (1 - share)), y0 = title ? 100 + k.tall(title, size) + 12 : 104, q = glide(part(t, 0, .7));
      return {m: k.live() + stands(y + 34, q) + (title ? k.title(Math.max(0, t - .3), title, {size}) : ''), x: 28, y: y0, w: 268, h: y - 6 - y0, ax: 162, a: 'middle', win: [0, y - 4, 360, 644 - y]};
    },
    row(x, y, w, h, {n, head, sub, value, on, q = 1}) {
      const l = n === undefined ? x : x + 36, base = y + h / 2 + (sub ? -2 : 8), room = w - (l - x) - (value ? 98 : 0);
      return (n === undefined ? '' : T(x, base, n, 27, Q)) + T(l, base, head, 26, K, {fit: room}) + (sub ? M(l, base + 23, sub, 18, S, {fit: room}) : '') + (value ? T(x + w, base, value, 25, on ? Q : K, {a: 'end', fit: 94}) : '') + k.rule(x, y + h - 2, w, q);
    },
    panel: (x, y, w, h, {on = false} = {}) => R(x, y, w, h, on ? Q : W, 6, on ? 1 : .8),
    cardOf: (x, y) => foot(y - 40, .84),
    arrive: (q, x, y, w, h, marks) => k.g({y: 18 * (1 - q), o: q}, marks),
    col: (x, low, w, h, q, {on = false} = {}) => R(x, low - h * q, w, h * q, on ? Q : blend(G, K, .3), 4),
    bar: (x, y, w, h, q, {i = 0, on = false} = {}) => R(x, y, w, h, L, 3) + R(x, y, w * q, h, on ? Q : k.hues[(i + 1) % k.hues.length], 3),
    pic: (i, x, y, w, h) => k.clip(x, y, w, h, k.photo(i, x, y, w, h), 6),
  };
}

const dark = (Q, G) => contrast(Q, G) >= 3 ? Q : blend(Q, '#000000', .3);
export const {make, brush, piece, looks} = hands({fallback: DEFAULT, faces: facesFrom(FACES, ['Geist', 'Geist'], WEIGHTS, 'Tres errores 38'), looks: {
  panel: {inks: ({main, dark: K, light: G}) => { const Q = dark(main, WHITE); return {G, K, Q, S: blend(K, G, .42), B: blend(G, Q, .34), W: WHITE, L: blend(WHITE, K, .13), CARD: WHITE, CQ: Q, ON: [WHITE], hues: [Q, K, blend(G, Q, .45), blend(K, G, .5)]}; }, tools: k => { Object.assign(k, light(k)); return panel(k); }},
  nightlight: {inks: ({dark: G, light: W, second: Q}) => { const K = blend(W, WHITE, .5); return {G, K, Q, S: blend(K, G, .34), B: blend(G, Q, .34), W: blend(G, Q, .16), L: blend(G, Q, .28), CARD: G, BIG: WHITE, CK: K, CS: blend(K, G, .22), CQ: Q, CP: Q, CL: blend(G, Q, .4), N: G, hues: [Q, blend(G, Q, .55), blend(G, Q, .32), K]}; }, tools: k => { Object.assign(k, light(k)); return nightlight(k); }},
  showroom: {inks: ({main, dark: K, light: G}) => { const Q = dark(main, G); return {G, K, Q, S: blend(K, G, .3), B: blend(G, K, .22), W: WHITE, L: blend(G, K, .16), CARD: K, ON: [WHITE], CK: WHITE, CS: blend(WHITE, K, .14), CQ: contrast(main, K) >= 3 ? main : blend(main, WHITE, .35), CP: WHITE, CL: blend(K, WHITE, .4), N: K, hues: [Q, K, blend(G, K, .4), blend(G, K, .22)]}; }, tools: k => { Object.assign(k, light(k)); return showroom(k); }},
}});
