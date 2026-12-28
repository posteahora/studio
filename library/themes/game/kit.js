// The Game theme's drawing kit. The theme has five looks, one for each kind of game: "platformer" (blocks, coins, a flag),
// "quest" (dialogue windows, a map, a chest), "arcade" (score, records, "versus"), "mobile" (thick glossy buttons and stars)
// and "world" (marks and a map over the real picture). They share the colours and the tools below; the brush, the clock and the
// person's shot come from library/_shared/sheet.js, which also says how a drawing is written:
//
//   export const mount = piece(defaults, {platformer: {draw, beats}, quest: {…}, …}, options);
//
// Colours: `main` is the sky or the field, `second` the coins, buttons and records, `dark` the outline and the night, `light` the
// paper and the window frames. Grass, earth and the second signal colour are worked out from them (inksOf).
import {sheet, WHITE, PI, range, hash, soft, part, hsl, fromHsl, lit, shaded, farther, facesFrom, blend, contrast} from '/library/_shared/sheet.js';
import {ICONS, PIXELS} from './sprites.js';

export * from '/library/_shared/sheet.js';
export const DEFAULT = {main: '#4DB8FF', dark: '#17182F', light: '#FFF4DA', second: '#FFC42E'};

/** The colours of a video in this theme's own names: a letter alone is the colour, 2 its shaded side, 3 its lit side. */
export function inksOf({main: S, dark: N, light: L, second: Y}) {
  const [hs, ss, ls] = hsl(S), [hy, sy] = hsl(Y), plain = ss < .16 && sy < .16, one = !plain && (farther(hs, hy) < 34 || sy < .16 || ss < .16), dim = ls < .42;
  // grass and the warm signal keep their own hues beside most skies, and give way in a set of one hue
  const G = plain ? blend(N, L, .52) : one ? shaded(blend(S, N, .18), .1) : farther(hs, 130) < 30 ? shaded(S, .28) : dim ? fromHsl(140, .42, .38) : '#4CC35A';
  const O = plain ? blend(N, L, .3) : one ? blend(Y, N, .3) : farther(hy, 22) < 16 ? fromHsl(hs + 0, Math.max(.5, ss), .5) : '#FF7F32';
  const B = plain ? blend(N, L, .36) : one ? blend(S, N, .55) : dim ? '#5B4468' : '#8A5A3A';
  const on = back => contrast(back, N) >= contrast(back, WHITE) ? N : WHITE, three = c => [c, shaded(c), lit(c)];
  const [S1, S2, S3] = three(S), [Y1, Y2, Y3] = three(Y), [G1, G2, G3] = three(G), [O1, O2, O3] = three(O);
  return {N, N2: blend(N, S, .16), N3: blend(N, S, .32), Q: blend(blend(N, S, .5), WHITE, .28), S: S1, S2, S3: blend(S, WHITE, .62), Y: Y1, Y2, Y3, G: G1, G2, G3, H: O1, H2: O2, H3: O3, L, L2: blend(L, B, .24), B, B2: shaded(B), B3: lit(B, .22), W: WHITE, on};
}

/** The faces of the looks: titles and figures, then the rest. */
const FACES = {
  platformer: [['Press Start 2P', 400, 0], ['Press Start 2P', 400, 0]], arcade: [['Press Start 2P', 400, 0], ['Press Start 2P', 400, 0]],
  quest: [['Jersey 10', 400, 0], ['Jersey 10', 400, 0]], mobile: [['Rubik', 900, -.02], ['Rubik', 700, 0]], world: [['Saira Condensed', 800, 0], ['Chakra Petch', 700, 0]],
};
const OWN = 'Press Start 2P';
export const facesOf = facesFrom(FACES, [OWN, OWN]);
/** Press Start 2P draws the accents of capital letters by making the letter lower. Here the letter stays whole and the accent stands over it. */
const tall = {Á: ['A', 0], É: ['E', 0], Í: ['I', 0], Ó: ['O', 0], Ú: ['U', 0], Ñ: ['N', 1], Ã: ['A', 1], Õ: ['O', 1], Â: ['A', 2], Ê: ['E', 2], Ô: ['O', 2], Ü: ['U', 3], À: ['A', 4]};
const signs = [[[4, -2], [3, -1]], [[2, -1], [3, -2], [4, -1], [5, -2]], [[3, -2], [2, -1], [4, -1]], [[2, -1], [5, -1]], [[3, -2], [4, -1]]];

/** What the theme adds to the brush. */
function tools(k) {
  const {N, W, C, look, big, small, T, M, X, wide, wrap, R, P, F, O, D, oval, clip, round, g, px, mark, saved, pop} = k;
  const pixels = look === 'platformer' || look === 'quest' || look === 'arcade';
  // ---------- things of the games
  const INK = {o: N, y: C.Y, l: C.Y3, Y: C.Y2, w: W, s: C.S3, g: C.G, G: C.G3, d: C.G2, b: C.B2, B: C.B, r: C.H, R: C.H2, p: C.H3, c: C.L, C: C.L2, n: C.N2, S: C.S, D: C.S2, q: C.Q};
  /** One of the pictures of sprites.js with its middle at x, y; `u` is the size of a square. */
  const sprite = (name, x, y, u = 3, more = {}) => { const rows = PIXELS[name] ?? PIXELS.star; return px(rows, x - rows[0].length * u / 2, y - rows.length * u / 2, u, {...INK, ...more}); };
  /** A coin that turns: `t` is the second it shows. */
  const coin = (x, y, u = 3, t = 0) => { const turn = Math.floor(t * 9) % 6, s = [1, .72, .3, .12, .3, .72][turn]; return g({at: [x, y], sx: s}, sprite('coin', x, y, u)); };
  const heart = (x, y, u = 3, full = true) => sprite('heart', x, y, u, full ? {} : {r: C.N2, w: C.N2, R: C.N2});
  const star = (x, y, u = 3, full = true) => sprite('star', x, y, u, full ? {} : {y: C.N3, w: C.N3, Y: C.N2});
  const cloud = (x, y, u = 6) => sprite('cloud', x, y, u);
  /** A block with a lit and a shaded edge; with `s`, the word on it. */
  const block = (x, y, w, h, colour = C.Y, u = 4) => { const [l, d] = [lit(colour), shaded(colour)]; return R(x - u, y, w + 2 * u, h, N) + R(x, y - u, w, h + 2 * u, N) + R(x, y, w, h, colour) + R(x, y, w, u, l) + R(x, y, u, h, l) + R(x, y + h - u, w, u, d) + R(x + w - u, y, u, h, d); };
  const word = (x, y, s, size, {f = C.Y, w = Math.min(320, wide(s, size) + size * 1.2), h = size * 2.05, ink = C.on(f), u = 4} = {}) => block(x, y, w, h, f, u) + T(x + w / 2 + 1, y + h / 2 + size * .53, s, size, ink, {a: 'middle', fit: w - 16});
  /** The ground of the platformer from y down, moved by dx. */
  const ground = (y, dx = 0) => mark(c => {
    const r = (x, yy, w, h, f) => { c.fillStyle = f; c.fillRect(x, yy, w, h); }, at = ((dx % 240) + 240) % 240; r(0, y, 360, 660 - y, C.B);
    for (let i = -10; i < 16; i++) for (let j = 0; y + 24 + j * 24 < 650; j++) { const n = i + 10; if ((n * 7 + j * 5) % 5 === 0) r(i * 24 + 8 + at, y + 32 + j * 24, 8, 4, C.B2); else if ((n * 3 + j) % 5 === 0) r(i * 24 + 4 + at, y + 28 + j * 24, 4, 4, C.B3); }
    r(0, y, 360, 16, C.G); r(0, y, 360, 4, C.G3); for (let i = -20; i < 31; i++) r(i * 12 + at, y + 16, (i + 21) % 3 ? 8 : 4, (i + 20) % 2 ? 8 : 4, C.G); r(0, y - 4, 360, 4, N);
  });
  const hill = (x, y, w) => mark(c => { for (let i = 0, k = w, t = y; k > 0; i++, k -= 16 + 8 * (i % 2), t -= 12) { c.fillStyle = i % 5 === 3 ? blend(C.G2, C.G, .3) : C.G2; c.fillRect(x - k / 2, t, k, 660 - t); } });
  const sky = (t = 0, {clouds = true} = {}) => R(0, 0, 360, 640, C.S) + (clouds ? cloud(((40 + t * 5) % 480) - 60, 62, 6) + cloud(((336 + t * 6) % 480) - 60, 78, 5) : '');
  const turf = (x, y, w) => block(x, y, w, 20, C.G) + R(x, y + 20, w, 14, C.B) + R(x + 8, y + 25, 12, 4, C.B2) + R(x + w * .6, y + 26, 16, 4, C.B2) + R(x - 4, y + 34, w + 8, 4, N);
  /** A figure built of squares, u each: the digits and "+", "-", "%", ".", ",". Answers its width too (built(s, u).w). */
  const DIGITS = {0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001', 5: '111100111001111', 6: '111100111101111', 7: '111001001001001', 8: '111101111101111', 9: '111101111001111', '+': '000010111010000', '-': '000000111000000', '%': '101001010100101', '.': '000000000000010', ',': '000000000010100', ' ': '000000000000000', '$': '011110111011110', '€': '011100111100011', x: '000101010101000'};
  const cells = s => [...String(s)].flatMap((ch, n) => [...(DIGITS[ch] ?? DIGITS['-'])].map((v, i) => v === '1' ? [n * 3.35 + i % 3, Math.floor(i / 3)] : null).filter(Boolean));
  const tileWide = (s, u) => ([...String(s)].length * 3.35 - .35) * u;
  /** `built(s, x, y, u, q)`: x is the middle; the squares fall in one after the other while q goes from 0 to 1. */
  const built = (s, x, y, u, q = 1, colour = C.Y) => { const left = x - tileWide(s, u) / 2, all = cells(s), n = all.length, on = all.map(([i, j], m) => [left + i * u, y + j * u, soft(part(q, m / n * .7, .3))]).filter(c => c[2] > 0); return on.map(([cx, cy, z]) => R(cx - 3, cy - 3 - 60 * (1 - z), u + 6, u + 6, N, 0, z)).join('') + on.map(([cx, cy, z]) => { const yy = cy - 60 * (1 - z), e = Math.max(2, Math.round(u * .11)); return g({o: z}, R(cx, yy, u, u, colour) + R(cx, yy, u, e, lit(colour)) + R(cx, yy, e, u, lit(colour)) + R(cx, yy + u - e, u, e, shaded(colour)) + R(cx + u - e, yy, e, u, shaded(colour))); }).join(''); };
  /** A window with stepped corners: the quest's dialogue, card and question. */
  const win = (x, y, w, h, f = C.N2, edge = C.L) => { const s = (d, c) => w - 2 * d < 17 || h - 2 * d < 17 ? '' : P(`M${x + d + 8} ${y + d}H${x + w - d - 8}v4h4v4h4V${y + h - d - 8}h-4v4h-4v4H${x + d + 8}v-4h-4v-4h-4V${y + d + 8}h4v-4h4Z`, c); return s(-4, N) + s(0, edge) + s(5, N) + s(8, f); };
  const field = (t = 0) => mark(c => { c.fillStyle = blend(C.G, C.G3, .35); c.fillRect(0, 0, 360, 640); for (let i = 0; i < 90; i++) { const x = (i * 83) % 360, y = (i * 149) % 640, a = x - x % 4, b = y - y % 4, up = Math.floor(t * 2 + i * .37) % 2; c.fillStyle = i % 3 ? C.G : C.G3; c.fillRect(a, b + (up ? 0 : 1), 4, 4); c.fillRect(a + 8, b + (up ? 1 : 0), 4, 4); c.fillRect(a + 4, b + 4, 4, 4); } });
  const parchment = () => mark(c => { c.fillStyle = C.L; c.fillRect(0, 0, 360, 640); c.fillStyle = blend(C.L, C.L2, .42); for (let i = 0; i < 60; i++) c.fillRect((i * 97) % 352, (i * 61 + i * i * 7) % 632, 8 + (i % 3) * 4, 4); });
  const tree = (x, y, u = 4) => sprite('tree', x, y, u);
  /** The arcade's night, with stars that come nearer. */
  const night = (t = 0) => R(0, 0, 360, 640, N) + mark(c => { for (let i = 0; i < 46; i++) { const near = 1 + i % 3, y = ((i * 137 + t * 14 * near) % 640); c.fillStyle = i % 3 ? C.N3 : C.S; c.fillRect((i * 89 + i * i * 31) % 356, y - y % 2, 2 + near, 2 + near); } });
  const scan = (o = .15) => mark(c => { c.fillStyle = `rgba(0,0,0,${o})`; for (let y = 0; y < 640; y += 6) c.fillRect(0, y, 360, 2); });
  /** A bar of cells, v of n of them full. */
  const bar = (x, y, w, h, n, v, colour = C.Y, edge = W) => R(x - 4, y - 4, w + 8, h + 8, edge) + R(x, y, w, h, N) + range(n).map(i => { const cw = (w - 6) / n; return i < v ? R(x + 3 + i * cw, y + 3, (cw - 3) * Math.min(1, v - i), h - 6, colour) : ''; }).join('');
  /** Rays that turn slowly round x, y. */
  const rays = (x, y, a, b, t = 0, n = 14) => R(0, 0, 360, 640, a) + mark(c => { c.fillStyle = b; for (let i = 0; i < n; i++) { const q = i * 2 * PI / n + t * .12; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 900 * Math.cos(q), y + 900 * Math.sin(q)); c.lineTo(x + 900 * Math.cos(q + PI / n), y + 900 * Math.sin(q + PI / n)); c.fill(); } });
  // thick and glossy: the mobile game
  const button = (x, y, w, h, colour = C.H, {r = 22, down = 0} = {}) => { const [l, d] = [lit(colour), shaded(colour)]; return R(x - 5, y - 5 + 6 * down, w + 10, h + 20 - 6 * down, N, r + 5) + R(x, y + 8, w, h, d, r) + R(x, y + 6 * down, w, h, colour, r) + R(x + 8, y + 6 + 6 * down, w - 16, h * .34, l, r * .7, .72); };
  const orb = (x, y, r, colour = C.H) => { const [l, d] = [lit(colour), shaded(colour)]; return O(x, y + 5, r + 5, N) + O(x, y + 7, r, d) + O(x, y, r, colour) + oval(x, y - r * .42, r * .62, r * .34, l, .8); };
  const gold = (x, y, r, colour = C.Y, e = 5) => { const p = range(10).map(i => { const q = i % 2 ? r * .52 : r, a = -PI / 2 + i * PI / 5; return [x + q * Math.cos(a), y + q * Math.sin(a)]; }); return F(p.map(([a, b]) => [a, b + 3]), N, {stroke: N, sw: e * 2.4}) + F(p, colour, {stroke: colour, sw: 6}) + oval(x - r * .2, y - r * .25, r * .2, r * .13, W, .8, -.5); };
  const ribbon = (x, y, w, h, colour, s, size) => { const d = shaded(colour), edge = {stroke: N, sw: 5}; return F([[x - 24, y + 14], [x + 30, y + 14], [x + 30, y + h + 14], [x - 24, y + h + 14], [x - 8, y + h / 2 + 14]], d, edge) + F([[x + w + 24, y + 14], [x + w - 30, y + 14], [x + w - 30, y + h + 14], [x + w + 24, y + h + 14], [x + w + 8, y + h / 2 + 14]], d, edge) + R(x - 2.5, y - 2.5, w + 5, h + 5, N, 10) + R(x + 2.5, y + 2.5, w - 5, h - 5, colour, 6) + T(x + w / 2, y + h / 2 + size * .36, s, size, C.on(colour), {a: 'middle', fit: w - 24}); };
  const finger = (x, y, s = 1) => g({x, y, s, turn: -18}, P('M14 0c6 0 9 4 9 10v22l22 5c8 2 11 8 10 15l-3 20c-1 8-6 12-14 12H24c-6 0-10-2-13-7L-4 52c-4-7 3-13 9-9V10c0-6 3-10 9-10Z', W, {stroke: N, sw: 5}));
  const pill = (x, y, w, v, colour, h = 28) => R(x, y, w, h, N, h / 2) + clip(x + 4, y + 4, Math.max(0, (w - 8) * v), h - 8, R(x + 4, y + 4, w - 8, h - 8, colour, (h - 8) / 2) + R(x + 10, y + 7, w - 20, h * .18, W, 3, .5));
  /** Confetti thrown from x, y at second a. */
  const confetti = (t, a, x, y, n = 26, reach = 1) => { const q = t - a; return q <= 0 || q > 1.8 ? '' : range(n).map(i => { const way = -PI / 2 + (hash(i) - .5) * 2.6, v = (150 + 190 * hash(i + 40)) * reach, cx = x + Math.cos(way) * v * q, cy = y + Math.sin(way) * v * q + 260 * q * q, colour = [C.Y, C.H, C.S, C.G, W][i % 5], s = 5 + 5 * hash(i + 9), o = 1 - part(q, 1.2, .6); return pixels ? R(cx - s / 2, cy - s / 2, s, s, colour, 0, o) : g({at: [cx, cy], turn: q * 500 * (hash(i + 3) - .5), o}, R(cx - s / 2, cy - s / 3, s * 1.2, s * .7, colour, 1)); }).join(''); };
  // marks and maps: the open world
  const pin = (x, y, s = 1, colour = C.Y, label = '') => g({x, y, s}, F([[0, 0], [-15, -19], [0, -38], [15, -19]], N, {stroke: N, sw: 8}) + F([[0, 0], [-15, -19], [0, -38], [15, -19]], colour) + (label !== '' ? M(0, -12.5, label, 17, C.on(colour), {a: 'middle', fit: 24}) : O(0, -19, 5, N)));
  const ROADS = [[[-60, 120], [420, 40]], [[-60, 280], [420, 210]], [[-60, 450], [420, 390]], [[-60, 610], [420, 560]], [[40, -40], [96, 700]], [[170, -40], [214, 700]], [[300, -40], [330, 700]], [[-40, 520], [300, -40]]];
  const streets = ({park = true, water = true} = {}) => R(-200, -200, 760, 1040, C.N2) + ROADS.map(r => D(r, C.N3, 20)).join('') + (park ? F([[230, 470], [300, 460], [306, 530], [236, 542]], C.G2) : '') + (water ? P('M-10 0C60 40 20 90 -10 100Z', C.S2) : '');
  const arrow = (x, y, s = 1, turn = 0, colour = W) => g({x, y, s, turn}, F([[0, -15], [12, 13], [0, 7], [-12, 13]], colour, {stroke: N, sw: 5, under: true}));
  const mini = (x, y, r, t = 0) => O(x, y, r + 5, N) + round(x, y, r, g({x: x - 54, y: y - 76 + t * 1.6, s: .3}, streets() + D([[180, 640], [180, 420], [300, 390], [300, 200]], C.Y, 26))) + O(x, y, r + 1, null, {stroke: W, sw: 3}) + arrow(x, y, .62);
  const dusk = (from = 300, o = .88) => mark(c => { const v = c.createLinearGradient(0, from, 0, 640), n = parseInt(N.slice(1), 16), at = q => `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${q})`; v.addColorStop(0, at(0)); v.addColorStop(.45, at(o)); v.addColorStop(1, at(o)); c.fillStyle = v; c.fillRect(0, from, 360, 640 - from); });
  /** A band across the frame that opens from its middle: q of it. */
  const band = (y, h, q, marks = '', colour = N, o = .9) => { const hh = h * q, yy = y + (h - hh) / 2; return q <= 0 ? '' : R(0, yy, 360, hh, colour, 0, o) + clip(0, yy, 360, hh, marks) + R(0, yy, 360, 5, C.Y) + R(0, yy + hh - 5, 360, 5, C.Y); };
  /** A sign of sprites.js: squares in the pixel looks, a drawn one in the others. s is its height. */
  const icon = (name, x, y, s, colour = N) => pixels ? (PIXELS[`i-${name}`] ? px(PIXELS[`i-${name}`], x - s / 2, y - s / 2, s / 11, {o: colour}) : '') : g({x: x - s / 2, y: y - s / 2, s: s / 24}, P(ICONS[name] ?? ICONS.star, colour));
  const typing = (s, a, speed = 26) => a + [...String(s)].length / speed;
  /** "+1" that rises from a coin at second a. */
  const plus = (t, a, x, y, s = '+1', size = 15, colour = C.Y) => { const q = part(t, a, .7); return q <= 0 || q >= 1 ? '' : X(x, y - 34 * soft(q), s, size, colour, {a: 'middle', e: 3, o: 1 - part(q, .7, .3), face: small, fit: 200}); };
  return {pixels, sprite, coin, heart, star, cloud, block, word, ground, hill, sky, turf, tileWide, built, win, field, parchment, tree, night, scan, bar, rays, button, orb, gold, ribbon, finger, pill, confetti, pin, streets, arrow, mini, dusk, band, icon, typing, plus};
}

export const piece = sheet({fallback: DEFAULT, inks: inksOf, faces: facesOf, tools, brush: look => ({aside: 14, room: 276, accents: {font: OWN, narrow: 'Jersey 10', tall, signs}, edge: look === 'mobile' || look === 'world' ? 6 : 5, lead: look === 'platformer' || look === 'arcade' ? 1.5 : 1.02})});
