// Spell: a school of magic, in three looks. The drawings are shared by the calm themes (library/_shared/calm); here are the colours, the
// faces and the furniture of each look:
//
//   parchment  an old sheet with dark edges, a chart of stars, pictures and the speaker in ovals, a scroll under the face
//   castle     a blue night with stars, a castle with lit windows, arched windows full of light, candles in the air
//   gazette    an old newspaper with framed photographs that live and keep their colours
import {hands, facesFrom, blend, contrast, glide, hash, mix, part, range, soft, FOOT, PI} from '/library/_shared/calm/hand.js';
import {light} from '/library/_shared/calm/light.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#F2CF7E', dark: '#0A1026', light: '#E6D3A9', second: '#6E4A2A'};
const WEIGHTS = {'Cormorant Garamond': 600, 'EB Garamond': 500, 'Playfair Display': 700};
const FACES = {parchment: [['IM Fell English', 400, 0], ['IM Fell English', 400, .004]], castle: [['Almendra', 700, 0], ['Almendra', 700, .005]], gazette: [['Abril Fatface', 400, 0], ['Old Standard TT', 400, 0]]};
/** The slanted sister of a look's small face, for quiet lines; another face stays upright. */
const ITALIC = {'IM Fell English': 'IM Fell English Italic', 'Old Standard TT': 'Old Standard TT Italic'};
const WHITE = '#FFFFFF', ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

/** What the three looks share: stars, an oval and an arched window. */
function signs(k) {
  const {P, F, O, D, R} = k;
  const star8 = (x, y, r, c) => F(range(16).map(i => { const a = i * PI / 8 - PI / 2, s = i % 2 ? .24 * r : i % 4 ? .6 * r : r; return [x + Math.cos(a) * s, y + Math.sin(a) * s]; }), c);
  const star4 = (x, y, r, c, o = 1) => k.g({o}, P(`M${x} ${y - r}Q${x + r * .12} ${y - r * .12} ${x + r} ${y}Q${x + r * .12} ${y + r * .12} ${x} ${y + r}Q${x - r * .12} ${y + r * .12} ${x - r} ${y}Q${x - r * .12} ${y - r * .12} ${x} ${y - r}Z`, c));
  const oval = (x, y, w, h) => `M${x} ${y + h / 2}A${w / 2} ${h / 2} 0 1 1 ${x + w} ${y + h / 2}A${w / 2} ${h / 2} 0 1 1 ${x} ${y + h / 2}Z`;
  const arch = (x, y, w, h, up = Math.min(.7 * w, h * .8)) => `M${x} ${y + h}V${y + up}Q${x} ${y + up * .26} ${x + w / 2} ${y}Q${x + w} ${y + up * .26} ${x + w} ${y + up}V${y + h}Z`;
  /** A chart of the sky: rings, marks of the degrees, and a few stars joined by dotted lines, turned by `turn` degrees. */
  const chart = (x, y, r, c, w = 1.2, turn = 0) => k.g({at: [x, y], turn}, O(x, y, r, null, {stroke: c, sw: w * 1.5}) + O(x, y, r * .93, null, {stroke: c, sw: w * .7}) + O(x, y, r * .62, null, {stroke: c, sw: w * .8}) + range(36).map(i => { const a = i * PI / 18, q = i % 3 ? .965 : .88; return D([[x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a) * r * q, y + Math.sin(a) * r * q]], c, w * .7); }).join('')
    + [[-.3, -.5], [.1, -.3], [.42, -.42], [.3, .1], [-.12, .22], [-.5, .05]].map(([a, b], i, l) => { const e = l[(i + 1) % 6]; return D([[x + a * r * .9, y + b * r * .9], [x + e[0] * r * .9, y + e[1] * r * .9]], c, w * .8, 1, {dash: [2, 4]}) + star4(x + a * r * .9, y + b * r * .9, r * .075, c); }).join(''));
  return {star8, star4, oval, arch, chart, roman: n => ROMAN[n] ?? n, quill: ITALIC[k.small.font]};
}

function parchment(k) {
  const {R, T, M, P, O, D, G, K, S, Q, L, W, B} = k, ink = blend(k.second, G, .12);
  const sheet = () => k.kept(`parchment ${G} ${k.second}`, () => R(0, 0, 360, 640, G) + range(26).map(i => k.halo(360 * hash(i), 640 * hash(i + 40), 50 + 90 * hash(i + 80), i % 2 ? blend(G, '#FFF4D6', .5) : blend(G, k.second, .3), .34)).join('') + range(90).map(i => { const x = 360 * hash(i + 200), y = 640 * hash(i + 300); return D([[x, y], [x + 14 * hash(i + 1), y + 5 * hash(i + 7) - 2]], k.second, .5, 1, {o: .16}); }).join('')
    + range(84).map(i => { const e = i % 4, u = hash(i + 500), r = 26 + 40 * hash(i + 600), [x, y] = e === 0 ? [360 * u, -6] : e === 1 ? [360 * u, 646] : e === 2 ? [-6, 640 * u] : [366, 640 * u]; return k.halo(x, y, r, blend(k.second, '#3A2008', .3), .42); }).join('') + k.fade(0, 0, 360, 34, [[0, k.second, .5], [1, k.second, 0]]) + k.fade(0, 606, 360, 34, [[0, k.second, 0], [1, k.second, .5]]) + k.fade(0, 0, 22, 640, [[0, k.second, .45], [1, k.second, 0]], {across: true}) + k.fade(338, 0, 22, 640, [[0, k.second, 0], [1, k.second, .45]], {across: true}));
  const low = t => k.g({o: .42}, k.chart(180, 650, 150, ink, 1.2, 3 * t));
  /** Marks inside an oval with its two rings. */
  const inOval = (x, y, w, h, marks, sw = 2.6) => k.within(k.oval(x, y, w, h), marks) + P(k.oval(x, y, w, h), null, {stroke: K, sw}) + P(k.oval(x - 6, y - 6, w + 12, h + 12), null, {stroke: ink, sw: 1});
  /** A strip of the same paper with an uneven edge. */
  const scroll = (x, y, w, h) => k.raised(k.within(`M${x} ${y + 5}Q${x + w * .25} ${y - 3} ${x + w * .5} ${y + 2}T${x + w} ${y + 1}L${x + w - 4} ${y + h * .5}L${x + w} ${y + h - 3}Q${x + w * .7} ${y + h + 4} ${x + w * .5} ${y + h - 1}T${x} ${y + h}L${x + 4} ${y + h * .45}Z`, R(x - 4, y - 6, w + 8, h + 12, G) + k.g({y: y - 210, at: [0, 0]}, sheet()) + k.fade(x, y - 4, w, 12, [[0, k.second, .3], [1, k.second, 0]]) + k.fade(x, y + h - 10, w, 14, [[0, k.second, 0], [1, k.second, .4]])), {y: 5, b: 12, o: .36});
  /** A picture at the foot of the sheet, its upper edge torn. */
  const torn = (y, marks) => k.within(`M0 ${y + 6}Q40 ${y - 5} 90 ${y + 3}T180 ${y + 2}T270 ${y + 4}T360 ${y}V640H0Z`, marks);
  return {
    size: 41, lead: 1.04, rad: 3, pad: 20, stroke: 2, ink, sheet, low, inOval, scroll,
    ground: t => sheet() + low(t),
    title: (t, s, {size = k.size, y = 98, room = 268} = {}) => k.in(t, .04, k.head(162, y + size * .8, s, size, K, {room, a: 'middle'})),
    page(t, {title = '', photo: i = null, share = .4, size = k.size} = {}) {
      const h0 = title ? k.tall(title, size, 268) : 0, y0 = title ? 98 + h0 + 26 : 106, py = i === null ? 0 : Math.round(640 * (1 - share)), foot = i === null ? 492 : Math.min(FOOT, py - 16), q = glide(part(t, .1, .7));
      return {m: (i === null ? k.ground(t) : sheet() + (q > 0 ? k.g({y: 300 * (1 - q)}, torn(py, k.photo(i, 0, py - 6, 360, 646 - py, 1.08 - .08 * soft(part(t, .1, 3))) + k.fade(0, py - 6, 360, 30, [[0, k.second, .45], [1, k.second, 0]]))) : '')) + (title ? k.title(t, title, {size}) + k.in(t, .1, D([[94, y0 - 11], [152, y0 - 11]], ink, 1.2) + D([[172, y0 - 11], [230, y0 - 11]], ink, 1.2) + k.star8(162, y0 - 11, 8, ink)) : ''), x: 28, y: y0, w: 268, h: foot - y0, ax: 162, a: 'middle'};
    },
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const y = Math.round(640 * (1 - share)) + 8, h = 626 - y, w = Math.min(276, h * .82), y0 = title ? 98 + k.tall(title, size, 268) + 8 : 104, q = glide(part(t, 0, .7));
      return {m: sheet() + low(t) + (q < 1 ? k.within(k.oval(mix(-240, 180 - w / 2, q), mix(-300, y, q), mix(840, w, q), mix(1240, h, q)), k.window(180 - w / 2, y, w, h, q)) : inOval(180 - w / 2, y, w, h, k.me(180 - w / 2, y, w, h), 4) + k.star8(180 - w / 2 - 6, y + h / 2, 13, ink) + k.star8(180 + w / 2 + 6, y + h / 2, 13, ink)) + (title ? k.title(Math.max(0, t - .3), title, {size}) : ''), x: 28, y: y0, w: 268, h: y - 20 - y0, ax: 162, a: 'middle', win: [180 - w / 2, y, w, h]};
    },
    rule: (x, y, w, q = 1, colour = L) => R(x, y - .5, w * q, 1, colour),
    row(x, y, w, h, {n, head, sub, value, on, q = 1}) {
      const l = n === undefined ? x : x + 58, base = y + h / 2 + (sub ? -1 : 9), room = w - (l - x) - (value ? 96 : 0), r = Math.min(21, h / 2 - 6);
      return (n === undefined ? '' : O(x + 24, y + h / 2, r, null, {stroke: ink, sw: 1.5}) + O(x + 24, y + h / 2, r - 3.4, null, {stroke: ink, sw: .7}) + T(x + 24, y + h / 2 + 7, k.roman(n), 20, K, {a: 'middle', fit: r * 1.4})) + T(l, base, head, 30, K, {fit: room}) + (sub ? M(l, base + 24, sub, 20, S, {fit: room, font: k.quill}) : '') + (value ? T(x + w, base, value, 27, on ? Q : K, {a: 'end', fit: 92}) : '') + k.rule(l, y + h - 2, w - (l - x), q);
    },
    panel: (x, y, w, h, {on = false} = {}) => R(x, y, w, h, on ? Q : W, 3, on ? 1 : .62) + k.outline(x + 3, y + 3, w - 6, h - 6, on ? blend(Q, G, .5) : ink, .8, 2),
    tag(x, y, s, size = 18, {f = Q, c, a = 'start', room = 268} = {}) { const z = k.sized(s, size * 1.08, room - size * 1.4, k.small), w = k.wide(s, z, k.small) + size * 1.4, l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x, h = size * 1.66; return (f === k.CARD ? scroll(l, y - size * 1.18, w, h) : R(l, y - size * 1.18, w, h, f, 3)) + M(l + w / 2, y, s, z, c ?? k.on(f), {a: 'middle', fit: w}); },
    hi: (x, y, w, size, q = 1) => R(x, y + size * .16, w * q, 2, ink) + R(x, y + size * .16 + 4, w * q, 1, ink),
    ring: (x, y, r, q, {w = 20} = {}) => O(x, y, r + w * .34, null, {stroke: ink, sw: 1}) + O(x, y, r - w * .34, null, {stroke: ink, sw: 1}) + (q > 0 ? P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: Q, sw: w * .5}) : ''),
    bar: (x, y, w, h, q, {i = 0, on = false} = {}) => R(x, y, w * q, h, on ? Q : k.hues[(i + 1) % k.hues.length]) + k.outline(x, y, w, h, ink, 1, 1),
    col: (x, foot, w, h, q, {on = false} = {}) => R(x, foot - h * q, w, h * q, on ? Q : B) + (q > 0 ? k.outline(x, foot - h * q, w, h * q, ink, 1, 0) : ''),
    pic: (i, x, y, w, h) => inOval(x + 6, y + 6, w - 12, h - 12, k.photo(i, x, y, w, h), 1.8),
    cardOf: (x, y, w, h) => scroll(x, y, w, h),
    arrive: (q, x, y, w, h, marks) => k.clip(x + w / 2 - (w / 2 + 16) * q, y - 20, (w + 32) * q, h + 50, marks),
  };
}

const TOWERS = 'M0 170V120H34V86H28V74H36V66H44V74H52V66H60V74H68V86H62V120H96V60H88V46L112 0L136 46V60H128V104H150V26H142V12L170 -44L198 12V26H190V104H222V78H214V66L236 24L258 66V78H250V120H286V96H280V84H288V76H296V84H304V76H312V84H320V96H314V120H360V320H0Z', LIT = [[42, 96], [106, 72], [106, 98], [164, 40], [164, 70], [230, 90], [294, 104], [70, 134], [150, 128], [182, 128], [250, 140], [320, 140], [20, 140], [118, 146], [216, 146]];

function castle(k) {
  const {R, T, M, P, O, G, K, S, Q, N, B} = k, glass = blend(Q, '#FFC04D', .45), wax = blend(Q, WHITE, .55);
  const night = () => k.kept(`castle ${G} ${Q}`, () => k.fade(0, 0, 360, 640, [[0, blend(G, '#000000', .3)], [.5, G], [1, blend(G, '#5A78C8', .22)]]) + k.halo(270, 120, 300, blend(G, '#7C93DC', .5), .4) + k.halo(60, 420, 260, blend(G, '#7C93DC', .4), .3) + range(70).map(i => O(360 * hash(i + 3), 560 * hash(i + 90), .5 + 1.1 * hash(i + 170), blend(Q, WHITE, .7), {o: .25 + .6 * hash(i + 240)})).join('') + [[52, 74], [318, 70], [22, 300], [340, 356]].map(([x, y]) => k.star4(x, y, 6, blend(Q, WHITE, .5), .8)).join(''));
  /** The castle; `y` is the foot of its towers' tops, one window after another is lit. */
  const towers = (t, y = 552) => k.g({y}, P(TOWERS, blend(N, '#000000', .45)) + LIT.map(([x, a], i) => i % 4 === 3 || t < .1 + i * .07 ? P(k.arch(x, a, 11, 20), blend(glass, N, .6)) : k.glow(P(k.arch(x, a, 11, 20), glass), glass, 4)).join(''));
  const candle = (x, y, s = 1, t = 0) => k.g({x, y: y + 4 * Math.sin(t * 1.3 + x), s}, k.glow(P('M0 -26C7 -15 6 -7 0 -5C-6 -7 -7 -15 0 -26Z', blend(glass, WHITE, .35)), glass, 9) + R(-5, -3, 10, 34, wax, 2) + R(-5, 18, 10, 13, blend(wax, k.second, .3), 2));
  const moon = (x, y, r) => k.halo(x, y, r * 1.9, Q, .4) + O(x, y, r, blend(Q, WHITE, .5)) + [[-.3, -.2, .16], [.32, .28, .22], [.18, -.48, .1], [-.42, .4, .12]].map(([a, b, c]) => O(x + a * r, y + b * r, c * r, blend(blend(Q, WHITE, .5), k.second, .16))).join('');
  /** Marks inside an arched window with a frame of light. */
  const arched = (x, y, w, h, marks, {o = 1, sw = 5} = {}) => k.within(k.arch(x, y, w, h), marks) + k.glow(P(k.arch(x, y, w, h), null, {stroke: glass, sw, o}), glass, 9 * o);
  const shade = (y, o = .93) => k.fade(0, y, 360, 640 - y, [[0, N, 0], [.2, N, o * .82], [1, N, o]]);
  /** The arch across the frame, in which a picture or the speaker stands at the foot of a page. */
  const gate = (x, y, w, marks) => k.within(k.arch(x, y, w, 660 - y, Math.min(96, w * .7)), marks) + k.glow(P(k.arch(x, y, w, 660 - y, Math.min(96, w * .7)), null, {stroke: glass, sw: 5}), glass, 9);
  return {
    size: 41, lead: 1.06, rad: 8, pad: 14, stroke: 2.3, night, towers, candle, moon, arched, gate, shade, glass,
    ground: t => night() + towers(t),
    title: (t, s, {size = k.size, y = 98, room = 268} = {}) => k.in(t, .04, k.head(162, y + size * .8, s, size, Q, {room, a: 'middle'})),
    page(t, {title = '', photo: i = null, share = .4, size = k.size} = {}) {
      const y0 = title ? 98 + k.tall(title, size, 268) + 12 : 104, py = i === null ? 0 : Math.round(640 * (1 - share)), foot = i === null ? 498 : Math.min(FOOT, py - 20), q = glide(part(t, .1, .7));
      return {m: (i === null ? k.ground(t) : night() + (q > 0 ? k.g({y: 320 * (1 - q)}, gate(16, py - 8, 328, k.photo(i, 16, py - 8, 328, 656 - py, 1.08 - .08 * soft(part(t, .1, 3))))) : '')) + (title ? k.title(t, title, {size}) : ''), x: 28, y: y0, w: 268, h: foot - y0, ax: 162, a: 'middle'};
    },
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const y = Math.round(640 * (1 - share)), y0 = title ? 98 + k.tall(title, size, 268) + 8 : 102, w = 262, q = glide(part(t, 0, .7)), x = 180 - w / 2;
      return {m: night() + (q < 1 ? k.within(k.arch(mix(-200, x, q), mix(-420, y, q), mix(760, w, q), mix(1100, 660 - y, q)), k.window(x, y + 6, w, 634 - y, q)) : gate(x, y, w, k.me(x, y + 6, w, 634 - y))) + k.g({o: q}, candle(26, y + 120, .9, t) + candle(334, y + 160, .9, t + 2)) + (title ? k.title(Math.max(0, t - .3), title, {size}) : ''), x: 28, y: y0, w: 268, h: y - 12 - y0, ax: 162, a: 'middle', win: [x, y, w, 640 - y]};
    },
    rule: (x, y, w, q = 1, colour = B) => R(x, y - .6, w * q, 1.2, colour),
    row(x, y, w, h, {n, head, sub, value, on, q = 1}) {
      const l = n === undefined ? x : x + 54, base = y + h / 2 + (sub ? -1 : 9), room = w - (l - x) - (value ? 96 : 0), v = Math.min(52, h - 14);
      return (n === undefined ? '' : k.glow(P(k.arch(x + 4, y + h / 2 - v / 2, 34, v), glass), glass, 6) + T(x + 21, y + h / 2 + 11, n, 23, blend(k.second, '#000000', .3), {a: 'middle', fit: 28})) + T(l, base, head, 28, K, {fit: room}) + (sub ? M(l, base + 24, sub, 19, S, {fit: room}) : '') + (value ? T(x + w, base, value, 25, on ? Q : K, {a: 'end', fit: 92}) : '') + k.rule(l, y + h - 2, w - (l - x), q);
    },
    panel: (x, y, w, h, {on = false} = {}) => R(x, y, w, h, on ? Q : k.W, 8, on ? 1 : .8) + k.outline(x + .6, y + .6, w - 1.2, h - 1.2, on ? glass : B, 1.2, 8),
    tag(x, y, s, size = 18, {f = Q, c, a = 'start', room = 268} = {}) { const z = k.sized(s, size * 1.05, room - size * 1.4, k.small), w = k.wide(s, z, k.small) + size * 1.4, l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x; return R(l, y - size * 1.18, w, size * 1.68, f, size) + (f === k.CARD ? k.outline(l + .6, y - size * 1.18 + .6, w - 1.2, size * 1.68 - 1.2, Q, 1.2, size) : '') + M(l + w / 2, y, s, z, c ?? k.on(f), {a: 'middle', fit: w}); },
    hi: (x, y, w, size, q = 1) => q > 0 ? k.glow(R(x, y + size * .2, w * q, 2.4, glass, 1.2), glass, 6) : '',
    ring: (x, y, r, q, {w = 20} = {}) => O(x, y, r, null, {stroke: B, sw: w * .5}) + (q > 0 ? k.glow(P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: glass, sw: w * .5}), glass, 8) : ''),
    bar: (x, y, w, h, q, {i = 0, on = false} = {}) => R(x, y, w, h, B, h / 2, .55) + (on ? k.glow(R(x, y, w * q, h, glass, h / 2), glass, 5) : R(x, y, w * q, h, k.hues[(i + 1) % k.hues.length], h / 2)),
    col: (x, foot, w, h, q, {on = false} = {}) => h * q < 3 ? '' : on ? k.glow(P(k.arch(x, foot - h * q, w, h * q, Math.min(w * .6, h * q * .8)), glass), glass, 7) : P(k.arch(x, foot - h * q, w, h * q, Math.min(w * .6, h * q * .8)), B),
    pic: (i, x, y, w, h) => { const v = Math.min(w, h * 1.15); return arched(x + (w - v) / 2 + 3, y + 3, v - 6, h - 6, k.photo(i, x + (w - v) / 2, y, v, h), {sw: 2.4, o: .9}); },
    cardOf: (x, y, w, h, t = 0) => shade(y - 40) + k.glow(R(x + 16, y - 2, w - 32, 1.6, glass), glass, 5) + candle(x, y - 12, .72, t) + candle(x + w, y - 12, .72, t + 2),
    arrive: (q, x, y, w, h, marks) => k.g({y: 20 * (1 - q), o: q}, marks),
  };
}

function gazette(k) {
  const {R, T, M, P, O, D, G, K, S, Q, L, B, W} = k;
  const paper = () => k.kept(`gazette ${G} ${k.second}`, () => R(0, 0, 360, 640, G) + range(20).map(i => k.halo(360 * hash(i + 11), 640 * hash(i + 60), 60 + 80 * hash(i + 90), i % 2 ? blend(G, WHITE, .5) : blend(G, k.second, .2), .3)).join('') + range(420).map(i => R(360 * hash(i + 700), 640 * hash(i + 1200), .7, .7, K, 0, .16)).join('') + k.fade(0, 0, 360, 60, [[0, k.second, .16], [1, k.second, 0]]) + k.fade(0, 580, 360, 60, [[0, k.second, 0], [1, k.second, .18]]));
  const double = (y, x = 24, w = 312, q = 1) => R(x + w * (1 - q) / 2, y, w * q, 2, K) + R(x + w * (1 - q) / 2, y + 4, w * q, .9, K);
  /** Rows of small print nobody has to read: they fill the page as a newspaper does. */
  const print = (x, y, w, n, lead = 10) => range(n).map(i => R(x, y + i * lead, i % 9 === 8 ? w * .6 : w, 3, K, 0, .24)).join('');
  const columns = (y, n = 14) => print(24, y, 148, Math.min(n, Math.ceil((640 - y) / 10))) + print(188, y, 148, Math.min(n, Math.ceil((640 - y) / 10)));
  const framed = (x, y, w, h, marks, sw = 2.2) => k.clip(x, y, w, h, marks) + k.outline(x, y, w, h, K, sw, 0);
  /** The head of the paper: two rules and a small sun between two moons. */
  const head = (t = 9) => { const q = glide(part(t, 0, .6)); return double(92, 24, 276, q) + k.g({o: q}, R(122, 88, 80, 14, G) + k.star8(162, 95, 11, K) + [[132, 1], [192, -1]].map(([x, s]) => k.g({x, y: 95, sx: s}, P('M4 -6A6.4 6.4 0 1 0 4 6A5 5 0 1 1 4 -6Z', K))).join('')); };
  const slip = (x, y, w, h) => k.raised(P(`M${x} ${y + 3}L${x + w} ${y - 2}L${x + w - 3} ${y + h - 1}L${x + 3} ${y + h + 2}Z`, k.CARD), {y: 5, b: 12, o: .34});
  return {
    size: 37, lead: 1.08, rad: 0, pad: 18, stroke: 2.2, paper, double, print, columns, framed, masthead: head, slip,
    ground: t => paper() + head(t) + columns(522),
    title: (t, s, {size = k.size, y = 112, room = 268} = {}) => k.in(t, .04, k.head(162, y + size * .84, s, size, K, {room, a: 'middle'})),
    page(t, {title = '', photo: i = null, share = .4, size = k.size} = {}) {
      const h0 = title ? k.tall(title, size, 268) : 0, y0 = title ? 112 + h0 + 22 : 116, py = i === null ? 0 : Math.round(640 * (1 - share)) - 8, foot = i === null ? 506 : Math.min(FOOT, py - 12), q = glide(part(t, .1, .7));
      return {m: (i === null ? k.ground(t) : paper() + head(t) + (q > 0 ? framed(24, py + (590 - py) * (1 - q), 312, (590 - py) * q, k.photo(i, 24, py, 312, 590 - py, 1.08 - .08 * soft(part(t, .1, 3)))) : '') + columns(602)) + (title ? k.title(t, title, {size}) + R(24 + 138 * (1 - q), y0 - 9, 276 * q, 1, K) : ''), x: 28, y: y0, w: 268, h: foot - y0, ax: 162, a: 'middle'};
    },
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const y = Math.round(640 * (1 - share)) - 2, y0 = title ? 112 + k.tall(title, size, 268) + 8 : 114, q = glide(part(t, 0, .7));
      return {m: paper() + head(t) + columns(606) + k.window(mix(0, 24, q), mix(0, y, q), mix(360, 312, q), mix(640, 594 - y, q), 1) + (q >= 1 ? k.outline(24, y, 312, 594 - y, K, 2.4, 0) : '') + (title ? k.title(Math.max(0, t - .3), title, {size}) : ''), x: 28, y: y0, w: 268, h: y - 14 - y0, ax: 162, a: 'middle', win: [24, y, 312, 594 - y]};
    },
    rule: (x, y, w, q = 1, colour = K) => R(x, y - .5, w * q, 1, colour, 0, colour === K ? .5 : 1),
    row(x, y, w, h, {n, head: s, sub, value, on, q = 1}) {
      const l = n === undefined ? x : x + 46, base = y + h / 2 + (sub ? -1 : 9), room = w - (l - x) - (value ? 96 : 0);
      return (n === undefined ? '' : T(x + 16, y + h / 2 + 15, n, 42, K, {a: 'middle', fit: 34})) + T(l, base, s, 25, K, {fit: room}) + (sub ? M(l, base + 24, sub, 19, S, {fit: room}) : '') + (value ? T(x + w, base, value, 24, on ? Q : K, {a: 'end', fit: 92}) : '') + k.rule(x, y + h - 2, w, q);
    },
    panel: (x, y, w, h, {on = false} = {}) => R(x, y, w, h, on ? K : W, 0, on ? 1 : .7) + k.outline(x, y, w, h, K, 1.4, 0),
    inkOf: on => on ? G : K,
    tag(x, y, s, size = 18, {f = K, c, a = 'start', room = 268} = {}) { const z = k.sized(s, size * 1.06, room - size * 1.3, k.small), w = k.wide(s, z, k.small) + size * 1.3, l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x; return (f === k.CARD ? slip(l, y - size * 1.16, w, size * 1.62) : R(l, y - size * 1.16, w, size * 1.62, f)) + M(l + w / 2, y, s, z, c ?? k.on(f), {a: 'middle', fit: w}); },
    hi: (x, y, w, size, q = 1) => R(x, y + size * .16, w * q, 2.4, K) + R(x, y + size * .16 + 4.4, w * q, 1, K),
    ring: (x, y, r, q, {w = 20} = {}) => O(x, y, r + w * .5, null, {stroke: K, sw: 1.2}) + O(x, y, r - w * .5, null, {stroke: K, sw: 1.2}) + (q > 0 ? P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: K, sw: w - 6}) : ''),
    bar: (x, y, w, h, q, {i = 0, on = false} = {}) => R(x, y, w * q, h, on ? K : k.hues[(i + 1) % k.hues.length]) + k.outline(x, y, w, h, K, 1, 0),
    col: (x, foot, w, h, q, {on = false} = {}) => R(x, foot - h * q, w, h * q, on ? K : B) + (q > 0 ? k.outline(x, foot - h * q, w, h * q, K, 1.2, 0) : ''),
    pic: (i, x, y, w, h) => framed(x, y, w, h, k.photo(i, x, y, w, h), 1.8),
    cardOf: (x, y, w, h) => slip(x, y, w, h),
    arrive: (q, x, y, w, h, marks) => k.g({at: [x + w / 2, y + h], x: -40 * (1 - q), turn: -5 * (1 - q), o: Math.min(1, q * 2)}, marks),
  };
}

const firm = (c, on, want = 4) => { let out = c; for (let i = 0; i < 8 && contrast(out, on) < want; i++) out = blend(out, '#000000', .14); return out; };
const wear = furniture => k => { Object.assign(k, light(k)); Object.assign(k, signs(k)); return furniture(k); };
export const {make, brush, piece, looks} = hands({fallback: DEFAULT, faces: facesFrom(FACES, ['IM Fell English', 'IM Fell English'], WEIGHTS), looks: {
  parchment: {inks: ({main, light: G, second}) => { const K = blend(second, '#000000', .58), Q = firm(blend(second, main, .2), G, 4.2), pale = blend(G, '#FFF8E4', .6); return {main, second, G, K, Q, ON: [pale], BIG: blend(G, WHITE, .5), S: blend(K, second, .62), B: blend(G, second, .32), W: pale, L: blend(G, second, .5), CARD: G, CK: K, CS: blend(K, second, .6), CQ: Q, CP: second, CL: blend(G, second, .5), hues: [Q, blend(second, G, .3), blend(G, second, .32), K]}; }, tools: wear(parchment)},
  castle: {inks: ({main, dark, second}) => { const G = blend(dark, '#2A4390', .34), cream = blend(main, WHITE, .72); return {main, second, G, K: cream, Q: main, ON: [blend(second, '#000000', .45)], BIG: main, S: blend(cream, G, .28), B: blend(G, '#93A6E0', .36), W: blend(G, '#93A6E0', .16), L: blend(G, '#93A6E0', .36), CARD: dark, CK: main, CS: cream, CQ: main, CP: main, CL: blend(dark, '#93A6E0', .5), N: dark, N2: blend(G, '#93A6E0', .2), night: true, hues: [main, blend(G, '#A9B9EC', .62), blend(main, second, .45), blend(G, '#93A6E0', .36)]}; }, tools: wear(castle)},
  gazette: {inks: ({main, light: l, second}) => { const G = blend(l, '#F3F0E8', .72), K = blend(second, '#0C0A08', .78), Q = firm(second, G, 5); return {main, second, G, K, Q, ON: [G], BIG: blend(G, WHITE, .4), S: blend(K, G, .32), B: blend(G, second, .28), W: blend(G, WHITE, .5), L: blend(G, K, .22), CARD: blend(G, WHITE, .4), CK: K, CS: Q, CQ: K, CP: K, CL: blend(G, K, .3), hues: [K, second, blend(G, second, .45), blend(G, K, .3)]}; }, tools: wear(gazette)},
}});
