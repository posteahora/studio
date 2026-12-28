// Winter: Christmas and the weeks round it, in three looks. The drawings are shared by the calm themes (library/_shared/calm); here are the
// colours, the faces and the furniture of each look:
//
//   knitted   everything is knitted: the ground, the ornament, the large letters; words stand on a cream patch sewn on with a yellow thread
//   evening   the dark of a fir tree with lights out of focus, a garland, thin gold, baubles for the numbers
//   paper     a little town cut from paper: hills of snow, firs, houses with lit windows
import {hands, facesFrom, blend, contrast, glide, hash, mix, part, range, soft, FOOT, PI} from '/library/_shared/calm/hand.js';
import {light} from '/library/_shared/calm/light.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#1E4B3E', dark: '#0C231C', light: '#F3EAD6', second: '#E2AE46'};
const WEIGHTS = {'Rubik': [600, 400], 'Playfair Display': 600, 'Lora': 500, 'Baloo 2': 700, 'Nunito': 600};
const FACES = {knitted: [['Jersey 10', 400, 0], ['Fredoka', 500, 0]], evening: [['Cormorant', 500, -.01], ['Cormorant', 600, 0]], paper: [['Fredoka', 600, -.01], ['Fredoka', 500, 0]]};
const WHITE = '#FFFFFF';

// ---------------------------------------------------------------- knitting
const CELL = [6, 5], WOOL = new Map();
/** A thread of this colour as a pattern of stitches; `s` is the size of a stitch, 1 on the ground and less in letters. */
function wool(c, colour, s = 1) {
  const key = `${colour} ${s}`; let own = WOOL.get(key);
  if (!own) {
    const w = CELL[0] * 3, h = CELL[1] * 3, tile = Object.assign(document.createElement('canvas'), {width: w, height: h}), o = tile.getContext('2d'); o.fillStyle = blend(colour, '#000000', .3); o.fillRect(0, 0, w, h);
    for (const dy of [-h, 0, h]) for (const side of [-1, 1]) { o.save(); o.translate(w / 2 + side * w * .25, h / 2 + dy); o.rotate(-side * .56); o.fillStyle = colour; o.beginPath(); o.ellipse(0, 0, w * .2, h * .66, 0, 0, 7); o.fill(); o.fillStyle = blend(colour, WHITE, .2); o.beginPath(); o.ellipse(-w * .03, -h * .06, w * .08, h * .46, 0, 0, 7); o.fill(); o.restore(); }
    own = c.createPattern(tile, 'repeat'); own.setTransform(new DOMMatrix().scale(s / 3)); if (WOOL.size > 60) WOOL.clear(); WOOL.set(key, own);
  }
  return own;
}
const art = rows => rows.map(r => [...r].map(x => x === '#'));
const FLAKE = art(['.....#.....', '.#...#...#.', '..#.###.#..', '...##.##...', '..##...##..', '###..#..###', '..##...##..', '...##.##...', '..#.###.#..', '.#...#...#.', '.....#.....']);
const FIR = art(['....#....', '...###...', '..#####..', '...###...', '..#####..', '.#######.', '..#####..', '.#######.', '#########', '....#....', '....#....']);
const STAR = art(['...#...', '...#...', '.#####.', '..###..', '.#####.', '...#...', '...#...']);
const ZIG = art(['#.....', '##...#', '.##.##', '..###.', '...#..']), DOTS = art(['##..']), LINE = art(['#']);

function knitted(k) {
  const {M, P, G, S, Q, L, W, B, small} = k, R = k.R, big = k.big, own = big.font === 'Jersey 10', up = s => own ? String(s).toLocaleUpperCase() : String(s), GREEN = k.main;
  const stitched = (x, y, w, h, colour) => w <= 0 || h <= 0 ? '' : k.mark(c => k.saved(c, () => { c.fillStyle = wool(c, colour); c.fillRect(x, y, w, h); }));
  /** One sign of the ornament, again and again along a row of stitches: `at` is the row, `step` the stitches between two of them. */
  const along = (sign, at, step, colour, from = 0) => k.mark(c => k.saved(c, () => { c.fillStyle = wool(c, colour); for (let x = from; x < 60; x += step) sign.forEach((r, j) => r.forEach((lit, i) => { if (lit) c.fillRect((x + i) * CELL[0], (at + j) * CELL[1], CELL[0], CELL[1]); })); }));
  const T = (x, y, s, size, colour, o = {}) => k.words(big, x, y, up(s), size, own && size >= 21 ? c => wool(c, colour, size > 60 ? .7 : .46) : colour, o);
  const wide = (s, size, face = big) => k.wideOf(face === big ? up(s) : s, size, face), wrap = (s, size, room, most, face = big) => k.wrapOf(face === big ? up(s) : s, size, room, most, face);
  const head = (x, y, s, size, colour = k.K, {room = 304, most = 2, q = 1, ...o} = {}) => { const w = wrap(s, size, room, most); let left = q >= 1 ? Infinity : Math.floor(q * w.rows.join('').length); return w.rows.map((row, i) => { const seen = row.slice(0, Math.max(0, left)); left -= row.length; return T(x, y + i * w.size * k.lead, seen, w.size, colour, {...o, of: up(row), fit: 400}); }).join(''); };
  const jumper = () => k.kept(`knitted ${GREEN} ${G} ${k.second}`, () => stitched(0, 0, 360, 640, GREEN) + along(ZIG, 4, 6, G) + along(DOTS, 10, 4, k.second) + along(DOTS, 2, 4, k.second) + along(LINE, 102, 1, G) + along(DOTS, 104, 4, k.second) + along(FIR, 106, 12, G, 2) + along(DOTS, 118, 4, k.second) + along(STAR, 120, 10, G, 1));
  const thread = (x, y, w, h, colour = k.second) => k.mark(c => k.saved(c, () => { c.beginPath(); c.roundRect(x + 6, y + 6, w - 12, h - 12, 5); c.setLineDash([7, 5]); c.lineCap = 'round'; c.strokeStyle = colour; c.lineWidth = 2; c.stroke(); }));
  const patch = (x, y, w, h) => k.raised(R(x, y, w, h, G, 8), {y: 3, b: 8, o: .4}) + thread(x, y, w, h);
  /** The knitted hem over the foot of a picture: firs in a row. */
  const hem = y => k.raised(k.kept(`hem ${GREEN} ${G} ${k.second} ${y}`, () => k.clip(0, y, 360, 640, stitched(0, 0, 360, 660, G) + along(DOTS, Math.ceil(y / 5) + 2, 4, k.second) + along(FIR, Math.ceil(y / 5) + 5, 12, GREEN, 2) + along(DOTS, Math.ceil(y / 5) + 18, 4, k.second))), {y: -3, b: 8, o: .3});
  /** The cream band with a zigzag at both edges, from side to side. */
  const band = (y, h) => k.raised(k.clip(-4, y, 368, h, k.g({y: y % 5}, stitched(-6, y - 10, 372, h + 20, G)) + k.g({y: y + 6 - 20}, along(DOTS, 4, 4, GREEN)) + k.g({y: y + h - 11 - 20}, along(DOTS, 4, 4, GREEN))), {y: 4, b: 9, o: .36});
  return {
    size: 52, lead: .78, rad: 7, pad: 14, stroke: 2.8, T, wide, wrap, head, sized: (s, size, room, face = big) => k.sizedOf(face === big ? up(s) : s, size, room, face), stitched, along, jumper, thread, patch, mat: patch, TOYS: [W, k.second, blend(G, W, .62), blend(k.second, W, .5)], band, hem, signs: {FLAKE, FIR, STAR, ZIG, DOTS},
    tall: (s, size, room = 280, most = 2) => { const w = wrap(s, size, room, most); return w.rows.length * w.size * .78; },
    ground: () => jumper(),
    title: (t, s, {size = k.size, y = 102, room = 280, bare = true} = {}) => k.in(t, .04, (bare ? patch(20, y - 14, 320, k.tall(s, size, room) + 22) : '') + head(180, y + size * .64, s, size, k.K, {room, a: 'middle'})),
    page(t, {title = '', photo: i = null, share = .4, size = k.size} = {}) {
      const top = 88, y0 = title ? 102 + k.tall(title, size) + 8 : 106, py = i === null ? 0 : Math.round(640 * (1 - share)), foot = i === null ? 490 : Math.min(490, py - 24);
      return {m: jumper() + (i === null ? '' : k.in(t, .1, k.raised(R(20, py, 320, 600 - py, G, 8), {y: 3, b: 8, o: .4}) + k.clip(27, py + 7, 306, 586 - py, k.photo(i, 27, py + 7, 306, 586 - py, 1.08 - .08 * soft(part(t, .1, 3))), 4) + thread(23, py + 3, 314, 594 - py), 1)) + patch(20, top, 320, foot + 14 - top) + (title ? k.title(t, title, {size, bare: false}) : ''), x: 40, y: y0, w: 280, h: foot - y0 - 4, ax: 180, a: 'middle'};
    },
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const y = Math.round(640 * (1 - share)), y0 = title ? 102 + k.tall(title, size) + 8 : 104, q = glide(part(t, 0, .6));
      return {m: jumper() + R(mix(-20, 20, q), mix(-20, y - 8, q), mix(400, 320, q), mix(700, 616 - y, q), G, 8) + k.window(mix(0, 27, q), mix(0, y - 1, q), mix(360, 306, q), mix(640, 602 - y, q), 1) + (q >= 1 ? thread(23, y - 5, 314, 610 - y) : '') + k.g({o: q}, patch(20, 88, 320, y - 20 - 88)) + (title ? k.title(Math.max(0, t - .3), title, {size, bare: false}) : ''), x: 40, y: y0, w: 280, h: y - 32 - y0, ax: 180, a: 'middle', win: [27, y - 1, 306, 602 - y]};
    },
    rule: (x, y, w, q = 1, colour = L) => range(Math.floor(w * q / 9)).map(i => R(x + i * 9, y - 1, 5.4, 2, colour, 1)).join(''),
    row(x, y, w, h, {n, head: s, sub, value, on, q = 1}) {
      const l = n === undefined ? x : x + 44, base = y + h / 2 + (sub ? 0 : 10), room = w - (l - x) - (value ? 92 : 0);
      return (n === undefined ? '' : T(x + 18, y + h / 2 + 15, n, 48, Q, {a: 'middle', fit: 40})) + T(l, base, s, 33, k.K, {fit: room}) + (sub ? M(l, base + 22, sub, 18, S, {fit: room}) : '') + (value ? T(x + w, base, value, 31, on ? Q : k.K, {a: 'end', fit: 88}) : '') + k.rule(l, y + h - 2, w - (l - x), q);
    },
    panel: (x, y, w, h, {on = false} = {}) => R(x, y, w, h, on ? Q : blend(G, GREEN, .13), 7) + (on ? thread(x - 2, y - 2, w + 4, h + 4) : ''),
    tag(x, y, s, size = 18, {f = Q, c, a = 'start', room = 290} = {}) { const z = k.sizedOf(s, size, room - size * 1.6, small), w = k.wideOf(s, z, small) + size * 1.6, l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x, h = size * 1.8; return R(l, y - size * 1.24, w, h, f, 6) + k.outline(l + 3.5, y - size * 1.24 + 3.5, w - 7, h - 7, f === k.second ? G : k.second, 1.2, 4) + M(l + w / 2, y, s, z, c ?? k.on(f), {a: 'middle', fit: w}); },
    hi: (x, y, w, size, q = 1) => range(Math.floor(w * q / 9)).map(i => R(x + i * 9, y + size * .1, 6, 4, k.second, 2)).join(''),
    ring: (x, y, r, q, {w = 20} = {}) => k.O(x, y, r, null, {stroke: blend(G, GREEN, .16), sw: w}) + (q > 0 ? P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: Q, sw: w}) + P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: k.second, sw: 1.6, dash: [6, 5]}) : ''),
    bar: (x, y, w, h, q, {i = 0, on = false} = {}) => R(x, y, w, h, blend(G, GREEN, .16), 4) + (h > 13 && q > 0 ? k.clip(x, y, w * q, h, stitched(x, y, w, h, on ? Q : k.hues[(i + 1) % k.hues.length]), 4) : R(x, y, w * q, h, on ? Q : k.hues[(i + 1) % k.hues.length], 4)),
    col: (x, foot, w, h, q, {on = false} = {}) => k.clip(x, foot - h * q, w, h * q, stitched(x, foot - h, w, h, on ? Q : B), 3),
    pic: (i, x, y, w, h) => k.clip(x, y, w, h, k.photo(i, x, y, w, h), 6) + k.outline(x + 4, y + 4, w - 8, h - 8, k.second, 1.4, 4),
    cardOf: (x, y, w, h) => band(y - 3, h + 6),
    arrive: (q, x, y, w, h, marks) => k.clip(0, y - 16, 360 * q, h + 40, marks),
  };
}

// ---------------------------------------------------------------- an evening by the tree
function evening(k) {
  const {R, T, M, P, O, D, G, K, S, Q, N, B} = k, lamp = blend(Q, '#FFC860', .5);
  const tree = () => k.kept(`evening ${G} ${Q}`, () => R(0, 0, 360, 640, G) + range(12).map(i => k.halo(360 * hash(i + 5), 640 * hash(i + 25), 120 + 80 * hash(i), i % 2 ? blend(G, k.main, .8) : blend(G, '#000000', .5), .55)).join('') + range(46).map(i => { const x = 360 * hash(i + 60), y = 640 * hash(i + 130), r = 7 + 17 * hash(i + 210), o = .03 + .1 * hash(i + 300); return O(x, y, r, lamp, {o}) + O(x, y, r, null, {stroke: blend(lamp, WHITE, .3), sw: 1.1, o: o * 1.3}); }).join(''));
  /** A garland from edge to edge, `a` deep, with its lamps shining in turn. */
  const garland = (t, y, {a = 24, x = 0, w = 360, n = 9, s = 1, q = 1} = {}) => { const at = u => [x + u * w, y + Math.sin(u * PI * 3) * a / 2 + a / 2]; return D(range(49).map(i => at(i / 48)), blend(Q, G, .35), 1.3 * s, q) + range(n).map(i => { const u = (i + .5) / n, [X, Y] = at(u); return u > q ? '' : k.glow(P(`M${X} ${Y + 2 * s}c${6 * s} ${6 * s} ${6 * s} ${14 * s} 0 ${18 * s}c${-6 * s} ${-4 * s} ${-6 * s} ${-12 * s} 0 ${-18 * s}Z`, blend(lamp, WHITE, .4)), lamp, (5 + 4 * Math.sin(t * 2.4 + i * 2.1)) * s); }).join(''); };
  const bauble = (x, y, r, s, z) => k.line(x, y - r - 26, x, y - r - 7, Q, 1) + R(x - 5, y - r - 8, 10, 9, Q, 2) + O(x, y, r, N, {o: .66}) + O(x, y, r, null, {stroke: Q, sw: 1.4}) + P(`M${x - r * .7} ${y - r * .35}A${r * .8} ${r * .8} 0 0 1 ${x - r * .2} ${y - r * .75}`, null, {stroke: blend(Q, WHITE, .6), sw: 1.8}) + T(x, y + z * .31, s, z, K, {a: 'middle', fit: r * 1.6});
  const shade = (y, o = .94) => k.fade(0, y, 360, 640 - y, [[0, N, 0], [.2, N, o * .84], [1, N, o]]);
  const gold = (x, y, w, h, marks, r = Math.min(w, h, 100) / 2) => k.clip(x, y, w, h, marks, r) + k.outline(x, y, w, h, Q, 1.4, r);
  /** The speaker without the room, before the tree; y is where the head begins. */
  const stands = (y, q = 1, chin) => k.g({o: q}, tree()) + k.stood(y, q, chin) + k.g({o: q}, k.fade(0, 540, 360, 100, [[0, N, 0], [1, N, .7]]));
  return {
    size: 47, lead: .94, rad: 14, pad: 14, stroke: 1.7, quill: ITALIC[k.small.font], tree, garland, bauble, shade, gold, stands,
    ground: t => tree() + garland(t, 58, {q: glide(part(t, 0, .9))}) + garland(t, 540, {a: 28, q: glide(part(t, .1, .9))}),
    title: (t, s, {size = k.size, y = 102, room = 300} = {}) => k.in(t, .04, k.head(180, y + size * .74, s, size, K, {room, a: 'middle'})),
    page(t, {title = '', photo: i = null, share = .4, size = k.size} = {}) {
      const y0 = title ? 102 + k.tall(title, size, 300) + 14 : 108, py = i === null ? 0 : Math.round(640 * (1 - share)), foot = i === null ? 500 : Math.min(FOOT, py - 14), q = glide(part(t, .1, .7));
      return {m: (i === null ? k.ground(t) : tree() + garland(t, 58) + (q > 0 ? k.g({y: 40 * (1 - q), o: q}, gold(24, py, 312, 616 - py, k.photo(i, 24, py, 312, 616 - py, 1.08 - .08 * soft(part(t, .1, 3))), 44)) : '')) + (title ? k.title(t, title, {size}) : ''), x: 30, y: y0, w: 300, h: foot - y0, ax: 180, a: 'middle'};
    },
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const y = Math.round(640 * (1 - share)), y0 = title ? 102 + k.tall(title, size, 300) + 8 : 106, q = glide(part(t, 0, .7));
      return {m: k.live() + stands(y + 22, q) + garland(t, 58, {q}) + (title ? k.title(Math.max(0, t - .3), title, {size}) : ''), x: 30, y: y0, w: 300, h: y - 6 - y0, ax: 180, a: 'middle', win: [0, y, 360, 640 - y]};
    },
    rule: (x, y, w, q = 1, colour = B) => R(x, y - .5, w * q, 1, colour),
    row(x, y, w, h, {n, head, sub, value, on, q = 1}) {
      const l = n === undefined ? x : x + 58, base = y + h / 2 + (sub ? -2 : 10), room = w - (l - x) - (value ? 96 : 0), r = Math.min(20, h / 2 - 9);
      return (n === undefined ? '' : R(x + 20, y + h / 2 + 2 - r - 7, 8, 7, Q, 2) + O(x + 24, y + h / 2 + 2, r, N, {o: .6}) + O(x + 24, y + h / 2 + 2, r, null, {stroke: Q, sw: 1.3}) + T(x + 24, y + h / 2 + 10, n, 27, K, {a: 'middle', fit: r * 1.5})) + T(l, base, head, 33, K, {fit: room}) + (sub ? M(l, base + 24, sub, 21, S, {fit: room}) : '') + (value ? T(x + w, base, value, 30, on ? Q : K, {a: 'end', fit: 92}) : '') + k.rule(l, y + h - 2, w - (l - x), q);
    },
    panel: (x, y, w, h, {on = false} = {}) => R(x, y, w, h, on ? Q : N, Math.min(h / 2, 22), on ? 1 : .5) + (on ? '' : k.outline(x + .6, y + .6, w - 1.2, h - 1.2, blend(Q, G, .45), 1, Math.min(h / 2, 22))),
    tag(x, y, s, size = 18, {f = Q, c, a = 'start', room = 300} = {}) { const z = k.sized(s, size * 1.14, room - size * 1.6, k.small), w = k.wide(s, z, k.small) + size * 1.6, l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x; return R(l, y - size * 1.2, w, size * 1.72, f, size) + (f === k.CARD ? k.outline(l + .6, y - size * 1.2 + .6, w - 1.2, size * 1.72 - 1.2, Q, 1.1, size) : '') + M(l + w / 2, y, s, z, c ?? k.on(f), {a: 'middle', fit: w}); },
    hi: (x, y, w, size, q = 1) => R(x, y + size * .18, w * q, 1.6, Q),
    ring: (x, y, r, q, {w = 20} = {}) => O(x, y, r, null, {stroke: B, sw: 1.4}) + (q > 0 ? k.glow(P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: Q, sw: w * .3}), lamp, 5) : ''),
    bar: (x, y, w, h, q, {i = 0, on = false} = {}) => R(x, y, w, h, B, h / 2, .5) + (on ? k.glow(R(x, y, w * q, h, Q, h / 2), lamp, 4) : R(x, y, w * q, h, k.hues[(i + 1) % k.hues.length], h / 2)),
    col: (x, foot, w, h, q, {on = false} = {}) => h * q < 2 ? '' : k.fade(x, foot - h * q, w, h * q, on ? [[0, Q], [1, Q, .35]] : [[0, blend(G, Q, .42)], [1, blend(G, Q, .42), .3]]) + R(x, foot - h * q - 1, w, 2, on ? blend(Q, WHITE, .4) : Q),
    pic: (i, x, y, w, h) => gold(x, y + 1, w, h - 2, k.photo(i, x, y, w, h)),
    cardOf: (x, y, w, h, t = 0) => shade(y - 38) + garland(t, y - 16, {a: 12, x: 34, w: 292, n: 8, s: .56}),
    arrive: (q, x, y, w, h, marks) => k.g({y: 18 * (1 - q), o: q}, marks),
  };
}
/** The slanted sister of the small face, for quiet lines; another face stays upright. */
const ITALIC = {Cormorant: 'Cormorant Italic'};

// ---------------------------------------------------------------- a town of paper
function paper(k) {
  const {R, T, M, P, F, O, D, G, K, S, Q, L, W, B} = k, snow = '#FBFCFD', far = blend(G, snow, .55), near = blend(G, snow, .8), lamp = blend(k.second, '#FFE08A', .4), HOUSES = [blend(k.second, '#D07A3A', .35), blend(G, '#3F7896', .6), blend(k.second, snow, .3)];
  const wave = (y, a, ph) => `M-4 ${y + a * Math.sin(ph)}${range(25).map(i => `L${(i + 1) * 15} ${(y + a * Math.sin(ph + (i + 1) / 24 * PI * 2.1)).toFixed(1)}`).join('')}V680H-4Z`;
  const hill = (y, a, colour, ph = 0) => k.raised(P(wave(y, a, ph), colour), {y: -3, b: 7, o: .17});
  const fir = (x, y, s, colour = Q) => k.raised(k.g({x, y, s}, R(-4, -8, 8, 14, '#7A5A3E') + [[0, 34, 30], [-26, 28, 28], [-50, 21, 26]].map(([b, w, h], i) => F([[-w, b - 6], [w, b - 6], [0, b - 6 - h]], i % 2 ? blend(colour, snow, .16) : colour)).join('') + P('M-9 -68L0 -82L9 -68Q4 -64 0 -68T-9 -68Z', snow)), {y: 3, b: 4, o: .2});
  const house = (x, y, w, h, i) => k.raised(R(x, y - h, w, h, HOUSES[i % 3]) + F([[x - 7, y - h], [x + w / 2, y - h - w * .55], [x + w + 7, y - h]], snow), {y: 3, b: 6, o: .2}) + k.glow(R(x + w * .16, y - h * .72, w * .24, w * .28, lamp, 2) + R(x + w * .6, y - h * .72, w * .24, w * .28, lamp, 2), lamp, 4) + R(x + w * .38, y - w * .36, w * .24, w * .36, blend(k.dark, '#5B4636', .6), 2);
  const flake = (x, y, r, turn = 0) => k.g({x, y, turn}, [0, 60, 120].map(a => k.g({turn: a}, D([[0, -r], [0, r]], WHITE, r * .17, 1, {cap: 'round'}) + [-1, 1].map(s => D([[-r * .32, s * r * .85], [0, s * r * .55], [r * .32, s * r * .85]], WHITE, r * .15, 1, {cap: 'round'})).join(''))).join(''));
  const falling = t => range(24).map(i => O((i * 97 + 31 + 8 * Math.sin(t + i)) % 360, (i * 151 + 17 + t * (14 + i % 5 * 5)) % 650 - 5, 1.8 + i % 3 * .9, WHITE, {o: .6 + .1 * (i % 4)})).join('');
  const sky = t => R(0, 0, 360, 640, G) + falling(t);
  /** The town at the foot of the frame; y is where its snow begins. */
  const town = y => hill(y, 9, far, 2) + fir(40, y + 16, .56) + fir(326, y + 18, .66) + house(78, y + 38, 52, 44, 0) + house(148, y + 32, 44, 58, 1) + house(210, y + 38, 58, 40, 2) + hill(y + 48, 8, snow, .6) + fir(26, y + 96, .9) + fir(338, y + 104, 1);
  const framed = (x, y, w, h, marks, r = 14) => k.raised(R(x, y, w, h, snow, r), {y: 4, b: 9, o: .18}) + k.clip(x + 5, y + 5, w - 10, h - 10, marks, r - 4);
  /** The speaker without the room, behind a hill of snow; y is where the head begins. */
  const stands = (t, y, q = 1, chin) => k.g({o: q}, sky(t) + hill(y + 120, 14, far, 2) + fir(42, y + 176, .95) + fir(322, y + 166, 1.05) + house(-6, y + 214, 56, 46, 2)) + k.stood(y, q, chin) + k.g({y: 90 * (1 - q)}, hill(592, 8, snow, .6) + fir(24, 628, .9) + fir(338, 632, 1));
  return {
    size: 38, lead: 1.08, rad: 14, pad: 18, stroke: 2.8, hill, fir, house, flake, falling, sky, town, framed, stands, snow, near, wave,
    ground: t => sky(t) + town(538),
    title: (t, s, {size = k.size, y = 96, room = 308} = {}) => k.in(t, .04, k.head(180, y + size * .84, s, size, K, {room, a: 'middle'})),
    page(t, {title = '', photo: i = null, share = .4, size = k.size} = {}) {
      const y0 = title ? 96 + k.tall(title, size, 308) + 12 : 104, py = i === null ? 0 : Math.round(640 * (1 - share)), foot = i === null ? 504 : Math.min(FOOT, py - 20), q = glide(part(t, .1, .7));
      return {m: (i === null ? k.ground(t) : sky(t) + (q > 0 ? k.g({y: 300 * (1 - q)}, hill(py - 8, 7, snow, 1) + k.within(wave(py + 1, 7, 1), k.photo(i, 0, py - 10, 360, 650 - py, 1.08 - .08 * soft(part(t, .1, 3)))) + hill(612, 6, snow, 3) + fir(30, 636, .8) + fir(334, 638, .9)) : '')) + (title ? k.title(t, title, {size}) : ''), x: 28, y: y0, w: 304, h: foot - y0, ax: 180, a: 'middle'};
    },
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const y = Math.round(640 * (1 - share)), y0 = title ? 96 + k.tall(title, size, 308) + 8 : 100, q = glide(part(t, 0, .7));
      return {m: k.live() + stands(t, y + 24, q) + (title ? k.title(Math.max(0, t - .3), title, {size}) : ''), x: 28, y: y0, w: 304, h: y - 4 - y0, ax: 180, a: 'middle', win: [0, y, 360, 640 - y]};
    },
    rule: (x, y, w, q = 1, colour = blend(G, K, .22)) => R(x, y - .7, w * q, 1.4, colour, 1),
    row(x, y, w, h, {n, head, sub, value, on, q = 1}) {
      const v = Math.min(h - 8, 74), top = y + (h - v) / 2, l = n === undefined ? x + 16 : x + 58, base = top + v / 2 + (sub ? -2 : 8), room = x + w - 14 - l - (value ? 88 : 0);
      return k.raised(R(x, top, w * mix(.9, 1, q), v, snow, 16), {y: 3, b: 7, o: .15}) + (n === undefined ? '' : O(x + 30, top + v / 2, 17, Q) + T(x + 30, top + v / 2 + 7, n, 20, k.on(Q), {a: 'middle', fit: 24})) + T(l, base, head, 25, K, {fit: room}) + (sub ? M(l, base + 22, sub, 18, S, {fit: room}) : '') + (value ? T(x + w - 14, base, value, 23, on ? Q : K, {a: 'end', fit: 84}) : '');
    },
    panel: (x, y, w, h, {on = false} = {}) => k.raised(R(x, y, w, h, on ? Q : snow, 14), {y: 3, b: 7, o: .15}),
    tag(x, y, s, size = 18, {f = Q, c, a = 'start', room = 304} = {}) { const z = k.sized(s, size, room - size * 1.5, k.small), w = k.wide(s, z, k.small) + size * 1.5, l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x; return k.raised(R(l, y - size * 1.24, w, size * 1.8, f, size), {y: 2, b: 5, o: .22}) + M(l + w / 2, y, s, z, c ?? k.on(f), {a: 'middle', fit: w}); },
    hi: (x, y, w, size, q = 1) => R(x, y + size * .16, w * q, 6, k.second, 3),
    ring: (x, y, r, q, {w = 20} = {}) => k.raised(O(x, y, r + w * .9, snow), {y: 4, b: 10, o: .16}) + O(x, y, r, null, {stroke: far, sw: w}) + (q > 0 ? P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: Q, sw: w, cap: 'round'}) : ''),
    bar: (x, y, w, h, q, {i = 0, on = false} = {}) => R(x, y, w, h, snow, h / 2, .8) + R(x, y, w * q, h, on ? Q : k.hues[(i + 1) % k.hues.length], h / 2),
    col: (x, foot, w, h, q, {on = false} = {}) => h * q < 4 ? '' : k.raised(R(x, foot - h * q, w, h * q, on ? Q : B, 4), {y: 2, b: 4, o: .16}) + R(x - 2, foot - h * q - 4, w + 4, 9, snow, 4.5),
    pic: (i, x, y, w, h) => framed(x, y, w, h, k.photo(i, x, y, w, h)),
    cardOf: (x, y, w, h) => hill(y - 6, 7, far, 1.6) + hill(y - 14, 6, snow, 4.4) + fir(20, y + 2, .5) + fir(342, y + 4, .56) + (y + h < 520 ? hill(556, 8, near, 2) + fir(44, 612, .8) + house(88, 598, 50, 40, 0) + house(154, 602, 40, 52, 1) + house(210, 598, 54, 36, 2) + fir(312, 616, .9) : ''),
    arrive: (q, x, y, w, h, marks) => k.g({y: (640 - y) * (1 - q)}, marks),
  };
}

const firm = (c, on, want = 4) => { let out = c; for (let i = 0; i < 8 && contrast(out, on) < want; i++) out = blend(out, '#000000', .14); return out; };
const wear = furniture => k => { Object.assign(k, light(k)); return furniture(k); };
export const {make, brush, piece, looks} = hands({fallback: DEFAULT, faces: facesFrom(FACES, ['Fredoka', 'Fredoka'], WEIGHTS), looks: {
  knitted: {inks: ({main, dark, light: G, second}) => { const Q = firm(main, G, 5); return {main, second, dark, G, K: blend(Q, dark, .35), Q, ON: [G], BIG: G, S: blend(Q, G, .22), B: blend(main, G, .55), W: blend(G, main, .13), L: blend(G, main, .35), CARD: G, CK: blend(Q, dark, .35), CS: blend(Q, G, .2), CQ: Q, CP: Q, CL: blend(G, main, .3), hues: [Q, second, blend(main, G, .5), dark]}; }, tools: wear(knitted)},
  evening: {inks: ({main, dark, light: l, second: Q}) => { const G = blend(dark, main, .42), K = blend(l, WHITE, .5), N = blend(dark, '#000000', .35); return {main, second: Q, dark, G, K, Q, ON: [N], BIG: K, S: blend(Q, K, .35), B: blend(G, Q, .4), W: blend(G, Q, .14), L: blend(G, Q, .3), CARD: N, CK: K, CS: blend(Q, K, .3), CQ: Q, CP: Q, CL: blend(N, Q, .4), N, N2: blend(G, Q, .2), night: true, hues: [Q, blend(main, K, .42), blend(Q, G, .5), blend(main, K, .2)]}; }, tools: wear(evening)},
  paper: {inks: ({main, dark, second}) => { const G = blend('#C6DEEB', main, .1), K = blend(dark, '#1D3C4C', .5), Q = firm(main, G, 4.2); return {main, second, dark, G, K, Q, ON: [WHITE], BIG: WHITE, S: blend(K, G, .22), B: blend(G, main, .4), W: '#FBFCFD', L: blend(G, K, .2), CARD: '#FBFCFD', CK: K, CS: blend(K, G, .25), CQ: Q, CP: Q, CL: blend(G, K, .2), hues: [Q, second, blend(G, '#3F7896', .6), blend(G, main, .4)]}; }, tools: wear(paper)},
}});
