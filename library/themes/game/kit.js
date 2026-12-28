// The Game theme's drawing kit. The theme has five looks, one for each kind of game: "platformer" (blocks, coins, a flag),
// "quest" (dialogue windows, a map, a chest), "arcade" (score, records, "versus"), "mobile" (thick glossy buttons and stars)
// and "world" (marks and a map over the real picture). They share the colours, the clock and the tools below.
//
//   export const mount = piece(defaults, {platformer: {draw, beats}, quest: {…}, …}, options);
//
// `draw(k, p, t, life)` answers the frame at second t on a sheet of 360 x 640; `beats` are the drawing's own seconds at which
// each of props.times lands. A drawing is put together from tools that answer a mark, a short string that stands for one stroke
// of the brush: k.R(…) + k.word(…) + k.clip(…). The marks are painted on a canvas in their order. Words of a storyboard are only
// ever drawn, never written into a mark.
//
// options   over     stands on the picture: no ground, and leaves by itself at the end of its life. draw may answer [behind, in
//                    front] ("behind": "around" in the storyboard; around: true)
//           more     adds tools to k (parts.js: the furniture of the looks)
//           shot     shows the person's own video: k.live, k.me and k.person draw it; meta says `person: true` for the cut-out
//           exact    names of the lists that always have as many entries as their sample
//           stops    seconds at which the video is held, the same list as `freeze` in the piece's meta: k.at(i, marks)
//
// Colours: `main` is the sky or the field, `second` the coins, buttons and records, `dark` the outline and the night, `light` the
// paper and the window frames. Grass, earth and the second signal colour are worked out from them (inksOf).
import {blend, contrast} from '/library/_shared/palette.js';
import {clamp, headOf, plain as clean, sampleShot} from '/library/_shared/common/moments/pieces/_kit.js';
import {waited} from '/library/_shared/timed.js';
import {countUp} from '/library/_shared/counted.js';
import {ICONS, PIXELS} from './sprites.js';

export {clamp, countUp};
export const WHITE = '#FFFFFF', STANDS = 4, PI = Math.PI;
export const DEFAULT = {main: '#4DB8FF', dark: '#17182F', light: '#FFF4DA', second: '#FFC42E'};
export const mix = (a, b, q) => a + (b - a) * q, range = n => Array.from({length: Math.max(0, Math.floor(n))}, (_, i) => i);
/** How far something that starts at second `a` and takes `d` has got at `t`, 0 to 1, evenly. */
export const part = (t, a, d) => clamp((t - a) / d);
export const soft = x => 1 - (1 - x) ** 4, glide = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
/** Past the mark and back: how things land in a game. */
export const land = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
export const hash = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

// ---------------------------------------------------------------- colours
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
function hsl(hex) { const [r, g, b] = rgb(hex), hi = Math.max(r, g, b), lo = Math.min(r, g, b), l = (hi + lo) / 2, d = hi - lo; if (!d) return [0, 0, l]; return [60 * (hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4), d / (1 - Math.abs(2 * l - 1)), l]; }
function fromHsl(h, s, l) { const a = clamp(s) * Math.min(l, 1 - l), f = n => { const q = (n + h / 30) % 12; return Math.round(255 * clamp(l - a * Math.max(-1, Math.min(q - 3, 9 - q, 1)))).toString(16).padStart(2, '0'); }; return `#${f(0)}${f(8)}${f(4)}`.toUpperCase(); }
/** A lit and a shaded side of one colour, turned a little to yellow and to blue as pixel artists do. */
const lit = (c, q = .5) => { const [h, s, l] = hsl(c); return fromHsl(h, Math.min(1, s * 1.05), l + (1 - l) * q); }, shaded = (c, q = .3) => { const [h, s, l] = hsl(c); return fromHsl(h, Math.min(1, s * 1.08), l * (1 - q)); };
const farther = (a, b) => { const d = Math.abs(a - b) % 360; return Math.min(d, 360 - d); };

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

// ---------------------------------------------------------------- the brush
let ruler = null;
const measured = new Map();
export function widthOf(words, size, font, weight, ls = 0) {
  const key = `${weight}|${font}|${words}`; let w = measured.get(key);
  if (w === undefined) { ruler ??= document.createElement('canvas').getContext('2d'); ruler.font = `${weight} 100px "${font}"`; w = ruler.measureText(words).width / 100; if (measured.size > 2000) measured.clear(); measured.set(key, w); }
  return (w + ls * words.length) * size;
}
/** The faces of the looks: `big` for titles and figures, `small` for the rest. A video that names faces of its own ("style") gets those. */
const FACES = {
  platformer: [['Press Start 2P', 400, 0], ['Press Start 2P', 400, 0]], arcade: [['Press Start 2P', 400, 0], ['Press Start 2P', 400, 0]],
  quest: [['Jersey 10', 400, 0], ['Jersey 10', 400, 0]], mobile: [['Rubik', 900, -.02], ['Rubik', 700, 0]], world: [['Saira Condensed', 800, 0], ['Chakra Petch', 700, 0]],
};
/** How wide the letters of a face are beside those a drawing was made with, so that a chosen face fills the same place. */
const SAMPLE = 'Tres errores 38', OWN = 'Press Start 2P';
export function facesOf(look, asked) {
  const own = FACES[look] ?? FACES.platformer, name = s => String(s).replace(/["\\]/g, '');
  return ['head', 'body'].map((key, i) => {
    const [font, weight, ls] = own[i], want = name(asked?.[key] ?? OWN); if (want === OWN) return {font, weight, ls, scale: 1};
    const w = i ? 700 : 800, scale = clamp(widthOf(SAMPLE, 1, font, weight, ls) / widthOf(SAMPLE, 1, want, w), .8, 1.7); return {font: want, weight: w, ls: 0, scale};
  });
}
/** Press Start 2P draws the accents of capital letters by making the letter lower. Here the letter stays whole and the accent stands over it. */
const TALL = {Á: ['A', 0], É: ['E', 0], Í: ['I', 0], Ó: ['O', 0], Ú: ['U', 0], Ñ: ['N', 1], Ã: ['A', 1], Õ: ['O', 1], Â: ['A', 2], Ê: ['E', 2], Ô: ['O', 2], Ü: ['U', 3], À: ['A', 4]};
const SIGNS = [[[4, -2], [3, -1]], [[2, -1], [3, -2], [4, -1], [5, -2]], [[3, -2], [2, -1], [4, -1]], [[2, -1], [5, -1]], [[3, -2], [4, -1]]];

/** One word never takes the whole width of the frame, however short its row is: three quarters of it at most. */
const ONE = 268, alone = s => !/\s/.test(String(s).trim());
export function brush(C, look, faces, film, pictures) {
  const {N, W} = C; let strokes = [];
  const pixels = look === 'platformer' || look === 'quest' || look === 'arcade';
  const mark = stroke => `\u0001${strokes.push(stroke) - 1};`;
  const paint = (c, marks) => { for (const [, i] of String(marks).matchAll(/\u0001(\d+);/g)) strokes[i](c); };
  const saved = (c, draw) => { c.save(); draw(); c.restore(); };
  const [big, small] = faces;

  // ---------- words
  /** One line. `fit` is the room it has: a longer one is set smaller. `of` is the whole line while it is still being typed. */
  const words = (face, x, y, s, size, colour, {a = 'start', fit = a === 'middle' ? 2 * Math.min(x - 16, 344 - x) : a === 'end' ? x - 16 : 344 - x, stroke, sw = 0, o = 1, of = s, ls = face.ls, weight = face.weight, font = face.font} = {}) => {
    const all = String(s), whole = String(of); if (!all || o <= 0) return ''; if (alone(whole)) fit = Math.min(fit, ONE);
    let z = size * (font === face.font ? face.scale : 1); const wide = widthOf(whole, z, font, weight, ls); if (wide > fit) z *= Math.max(1, fit) / wide;
    // a small line too long for the wide eight-bit letters is written in the narrow pixel face, not in tiny ones
    if (font === OWN && face === small && z < size * .74) { font = 'Jersey 10'; z = Math.min(size * 1.55, Math.max(1, fit) / widthOf(whole, 1, font, weight, ls)); }
    const w = widthOf(whole, z, font, weight, ls), left = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x, own = font === OWN;
    return mark(c => saved(c, () => {
      c.globalAlpha *= Math.min(1, o); c.font = `${weight} ${z}px "${font}"`; c.letterSpacing = `${ls * z}px`; c.textAlign = 'left'; c.lineJoin = 'round'; c.fillStyle = colour; if (stroke) { c.strokeStyle = stroke; c.lineWidth = sw * 2; }
      const plain = own ? [...all].map(ch => TALL[ch]?.[0] ?? ch).join('') : all, u = z / 8, dots = own ? [...all].flatMap((ch, i) => TALL[ch] ? SIGNS[TALL[ch][1]].map(([dx, dy]) => [left + (i * 8 + dx) * u, y - z * .875 - u * .4 + dy * u]) : []) : [];
      if (stroke) { c.strokeText(plain, left, y); for (const [dx, dy] of dots) c.strokeRect(dx, dy, u, u); }
      c.fillText(plain, left, y); for (const [dx, dy] of dots) c.fillRect(dx, dy, u + .2, u + .2);
    }));
  };
  const T = (x, y, s, size, colour, o) => words(big, x, y, s, size, colour, o), M = (x, y, s, size, colour, o) => words(small, x, y, s, size, colour, o);
  const wide = (s, size, face = big) => widthOf(String(s), size * face.scale, face.font, face.weight, face.ls);
  /** The size at which a line fits its room. */
  const sized = (s, size, room, face = big) => { const w = wide(s, size, face), most = alone(s) ? Math.min(room, ONE) : room; return w > most ? size * most / w : size; };
  /** Words with a thick outline and a drop below: they stand on any picture. */
  const X = (x, y, s, size, colour, {e = pixels ? 5 : 6, edge = N, face = big, ...o} = {}) => words(face, x, y + e * .7, s, size, edge, {...o, stroke: edge, sw: e}) + words(face, x, y, s, size, colour, o);
  /** A phrase in as many rows as it needs, two at most unless told: {rows, size}. The size gives way only when the rows are used up. */
  const wrap = (s, size, room = 304, most = 2, face = big) => {
    const all = String(s).trim().split(/\s+/), split = n => { if (n === 1 || all.length < n) return [all.join(' ')]; let best = null; const go = (from, left, rows) => { if (left === 1) { const out = [...rows, all.slice(from).join(' ')], most = Math.max(...out.map(r => wide(r, 1, face))); if (!best || most < best.most) best = {most, out}; return; } for (let i = from + 1; i <= all.length - left + 1; i++) go(i, left - 1, [...rows, all.slice(from, i).join(' ')]); }; go(0, n, []); return best.out; };
    for (let n = 1; n <= most; n++) { const rows = split(n), z = Math.min(...rows.map(r => sized(r, size, room, face))); if (z > size * .86 || n === most || rows.length < n) return {rows, size: z}; }
  };
  /** The same drawn with T, M or X (`with`): y is the foot of the first row; `up` makes it the foot of the last. */
  const lines = (draw, x, y, s, size, colour, {room = 304, most = 2, lead = pixels && look !== 'quest' ? 1.5 : 1.02, up = false, q = 1, ...o} = {}) => { const face = draw === M ? small : o.face ?? big, w = wrap(s, size, room, most, face), n = w.rows.length; let shown = q >= 1 ? Infinity : Math.floor(q * w.rows.join('').length); return w.rows.map((row, i) => { const seen = [...row].slice(0, Math.max(0, shown)).join(''); shown -= [...row].length; return draw(x, y + (up ? i - n + 1 : i) * w.size * lead, seen, w.size, colour, {...o, of: row, fit: room}); }).join(''); };
  /** Letters of light and shade, one over the other: the arcade's title. */
  const stack = (x, y, s, size, colours, d = 5, o = {}) => words(big, x, y + colours.length * d, s, size, N, {...o, stroke: N, sw: 6}) + colours.map((c, i) => words(big, x, y + (colours.length - 1 - i) * d, s, size, c, o)).join('');

  // ---------- shapes
  const R = (x, y, w, h, colour, r = 0, o = 1) => w <= 0 || h <= 0 || o <= 0 ? '' : mark(c => saved(c, () => { c.globalAlpha *= Math.min(1, o); c.fillStyle = colour; if (r) { c.beginPath(); c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); c.fill(); } else c.fillRect(x, y, w, h); }));
  const way = (d, points) => { const p = new Path2D(typeof d === 'string' ? d : undefined); if (points) { points.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath(); } return p; };
  const shape = (make, colour, {stroke, sw = 0, o = 1, q = 1, long = 0, dash, cap = 'round', under = false} = {}) => o <= 0 || q <= 0 ? '' : mark(c => saved(c, () => {
    const p = make(); c.globalAlpha *= Math.min(1, o); c.lineJoin = 'round'; c.lineCap = cap; const line = () => { if (!stroke) return; c.strokeStyle = stroke; c.lineWidth = sw; if (dash) c.setLineDash(dash); else if (q < 1) c.setLineDash([long * q, long * 2]); c.stroke(p); };
    if (under) line(); if (colour) { c.fillStyle = colour; c.fill(p); } if (!under) line();
  }));
  /** A filled path of an SVG, a polygon, a circle. `stroke` and `sw` draw an edge, `under` puts it behind the fill. */
  const P = (d, colour, o) => shape(() => way(d), colour, o), F = (points, colour, o) => shape(() => way(null, points), colour, o);
  const O = (x, y, r, colour, o) => r <= 0 ? '' : shape(() => { const p = new Path2D(); p.arc(x, y, r, 0, 7); return p; }, colour, o);
  const oval = (x, y, rx, ry, colour, o = 1, turn = 0) => mark(c => saved(c, () => { c.globalAlpha *= o; c.fillStyle = colour; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), turn, 0, 7); c.fill(); }));
  /** A line drawn along its way, `q` of it. `points` are its corners. */
  const lengthOf = points => points.slice(1).reduce((n, p, i) => n + Math.hypot(p[0] - points[i][0], p[1] - points[i][1]), 0);
  const D = (points, colour, width, q = 1, {dash, cap = 'butt', o = 1} = {}) => q <= 0 ? '' : dash
    ? mark(c => saved(c, () => { c.globalAlpha *= o; c.strokeStyle = colour; c.lineWidth = width; c.lineCap = cap; c.lineJoin = 'round'; c.setLineDash(dash); c.beginPath(); cutAt(points, q).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); }))
    : mark(c => saved(c, () => { c.globalAlpha *= o; c.strokeStyle = colour; c.lineWidth = width; c.lineCap = cap; c.lineJoin = 'round'; c.beginPath(); cutAt(points, q).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); }));
  /** The first `q` of a line of corners. */
  const cutAt = (points, q) => { if (q >= 1) return points; let left = lengthOf(points) * q; const out = [points[0]]; for (let i = 1; i < points.length; i++) { const [a, b] = [points[i - 1], points[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d >= left) { const s = d ? left / d : 0; out.push([mix(a[0], b[0], s), mix(a[1], b[1], s)]); return out; } out.push(b); left -= d; } return out; };
  /** The point `q` of the way along it. */
  const along = (points, q) => cutAt(points, clamp(q)).at(-1);
  /** A smooth line through bezier corners, as many short ones. */
  const curve = (...beziers) => beziers.flatMap(([a, b, c, d], j) => range(25).slice(j ? 1 : 0).map(i => { const q = i / 24, r = 1 - q; return [0, 1].map(n => r ** 3 * a[n] + 3 * r * r * q * b[n] + 3 * r * q * q * c[n] + q ** 3 * d[n]); }));
  const inside = (add, marks) => marks ? mark(c => saved(c, () => { const p = new Path2D(); add(p); c.clip(p); paint(c, marks); })) : '';
  const clip = (x, y, w, h, marks, r = 0) => w <= 0 || h <= 0 ? '' : inside(p => r ? p.roundRect(x, y, w, h, r) : p.rect(x, y, w, h), marks);
  const round = (x, y, r, marks) => r <= 0 ? '' : inside(p => p.arc(x, y, r, 0, 7), marks);
  const poly = (points, marks) => inside(p => p.addPath(way(null, points)), marks);
  /** Moved, scaled and turned round a point; `o` lets the picture under it through. */
  const g = ({x = 0, y = 0, s = 1, sx = s, sy = s, turn = 0, at = [0, 0], o = 1}, marks) => o <= 0 || !marks || sx === 0 || sy === 0 ? '' : mark(c => saved(c, () => { c.globalAlpha *= Math.min(1, o); c.translate(at[0] + x, at[1] + y); if (turn) c.rotate(turn * PI / 180); c.scale(sx, sy); c.translate(-at[0], -at[1]); paint(c, marks); }));
  /** A picture of squares: rows of letters, each the name of a colour. */
  const px = (rows, x, y, u, colours) => mark(c => rows.forEach((row, j) => { let i = 0; while (i < row.length) { let e = i; while (row[e] === row[i]) e++; const colour = colours[row[i]]; if (colour) { c.fillStyle = colour; c.fillRect(x + i * u, y + j * u, (e - i) * u + .3, u + .3); } i = e; } }));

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

  // ---------- moves. `a` is always the second a move starts
  const come = (t, a, d = .4) => soft(part(t, a, d)), ease = (t, a, d = .5) => glide(part(t, a, d));
  /** Jumps in from below, as a hero does: up past its place and down onto it. */
  const hop = (t, a, marks, {far = 60, d = .5} = {}) => { const q = part(t, a, d); return q <= 0 ? '' : g({y: q >= 1 ? 0 : far * (1 - q) - Math.sin(q * PI) * far * .55, o: Math.min(1, q * 5)}, marks); };
  const drop = (t, a, marks, {far = 420, d = .42} = {}) => { const q = part(t, a, d); if (q <= 0) return ''; const fall = q < .62 ? (q / .62) ** 2 : 1 - Math.abs(Math.sin((q - .62) / .38 * PI)) * .06; return g({y: -far * (1 - fall)}, marks); };
  const pop = (t, a, x, y, marks, d = .38) => { const q = part(t, a, d); return q <= 0 ? '' : g({at: [x, y], s: Math.max(.001, land(q)), o: Math.min(1, q * 4)}, marks); };
  const slide = (t, a, dx, dy, marks, d = .42) => { const q = come(t, a, d); return q <= 0 ? '' : g({x: dx * (1 - q), y: dy * (1 - q), o: Math.min(1, q * 3)}, marks); };
  /** Letters as they are typed, one after the other. */
  const typed = (s, t, a, speed = 26) => [...String(s)].slice(0, Math.max(0, Math.floor((t - a) * speed))).join(''), typing = (s, a, speed = 26) => a + [...String(s)].length / speed;
  const blink = (t, speed = 2) => Math.floor(t * speed * 2) % 2 === 0;
  /** Shaken for a moment when something lands at second a: how far, in steps of the sheet. */
  const shake = (t, a, much = 6) => t > a && t < a + .28 ? Math.round(Math.sin((t - a) * 90) * much * (1 - (t - a) / .28)) : 0;
  const flash = (t, a, o = .8, colour = W) => t < a ? '' : R(0, 0, 360, 640, colour, 0, o * (1 - part(t, a, .22)));
  /** "+1" that rises from a coin at second a. */
  const plus = (t, a, x, y, s = '+1', size = 15, colour = C.Y) => { const q = part(t, a, .7); return q <= 0 || q >= 1 ? '' : X(x, y - 34 * soft(q), s, size, colour, {a: 'middle', e: 3, o: 1 - part(q, .7, .3), face: small, fit: 200}); };

  // ---------- pictures and the person
  const drawn = (c, picture, x, y, w, h, z = 1, [fx, fy] = [.5, .42]) => { const iw = picture.videoWidth || picture.naturalWidth || picture.width, ih = picture.videoHeight || picture.naturalHeight || picture.height, q = Math.max(w / iw, h / ih) * z, sw = Math.min(iw, w / q), sh = Math.min(ih, h / q); c.drawImage(picture, (iw - sw) * fx, (ih - sh) * fy, sw, sh, x, y, w, h); };
  /** The user's picture number i, filling a box. */
  const photo = (i, x, y, w, h, z = 1) => w <= 0 || h <= 0 ? '' : mark(c => { const own = pictures[i % pictures.length]; if (own) drawn(c, own, x, y, w, h, Math.max(1, z)); else { c.fillStyle = C.N2; c.fillRect(x, y, w, h); } });
  const FACE = {x: .32, y: .27, w: .36, h: .26}, headTop = () => clamp(headOf(film.face ?? FACE)[1], 0, .7) * 640;
  /** The first row of the full frame that a window shows, so that the head and the shoulders are in it. */
  const rowFor = (w, h) => { const seen = 640 * h / (w * 16 / 9) || 640; return clamp(headTop() - Math.max(12, seen * .08), 0, Math.max(0, 640 - seen)); };
  /** The person's video in a window, always as wide as the window: `q` is how far it has gone from the full frame, 0 to 1. */
  const me = (x, y, w, h, q = 1, r = 0) => clip(x, y, w, h, mark(c => { if (film.live) c.drawImage(film.live, x, y - rowFor(w, h) * q * w / 360, w, w * 16 / 9); }), r);
  /** The same, cut out: what is behind the person is drawn before it. */
  const meCut = (x, y, w, h, r = 0) => clip(x, y, w, h, mark(c => { const p = film.cut ?? film.live; if (p) c.drawImage(p, x, y - rowFor(w, h) * w / 360, w, w * 16 / 9); }), r);
  const live = (dx = 0, dy = 0, s = 1) => mark(c => { if (film.live) c.drawImage(film.live, 180 - 180 * s + dx, 320 - 320 * s + dy, 360 * s, 640 * s); });
  /** The person without the room; the feet of the picture stay on the frame's foot when it is made smaller. */
  const person = (dx = 0, dy = 0, s = 1) => mark(c => { if (film.cut) c.drawImage(film.cut, 180 - 180 * s + dx, 640 - 640 * s + dy, 360 * s, 640 * s); });
  /** An edge round the person, in one colour. */
  const contour = (colour, width = 4, dx = 0, dy = 0, s = 1) => mark(c => { if (film.cut) c.drawImage(rim(film.cut, colour, width), 180 - 180 * s + dx, 640 - 640 * s + dy, 360 * s, 640 * s); });
  /** The video in large squares, `u` steps of the sheet each. */
  const squares = (u, x = 0, y = 0, w = 360, h = 640) => mark(c => { if (!film.live) return; const [a, b] = [Math.max(1, Math.round(360 / u)), Math.max(1, Math.round(640 / u))], s = sheet(a, b); s.getContext('2d').drawImage(film.live, 0, 0, a, b); saved(c, () => { c.imageSmoothingEnabled = false; c.drawImage(s, x * a / 360, y * b / 640, w * a / 360, h * b / 640, x, y, w, h); }); });
  /** Draws with the video as it was at stop i (options.stops). */
  const at = (i, marks) => mark(c => { const now = {...film}; Object.assign(film, film.held[i] ?? {}); paint(c, marks); Object.assign(film, now); });

  return {...C, C, look, pixels, big, small, T, M, X, stack, wide, sized, wrap, lines, R, P, F, O, D, oval, clip, round, poly, g, px, along, curve, lengthOf, sprite, coin, heart, star, cloud, block, word, ground, hill, sky, turf, built, tileWide, win, field, parchment, tree, night, scan, bar, rays, button, orb, gold, ribbon, finger, pill, confetti, pin, streets, arrow, mini, dusk, band, icon,
    come, ease, hop, drop, pop, slide, typed, typing, blink, shake, flash, plus, part, soft, glide, land, mix, clamp, range, hash, count: countUp, lit, shaded, blend, contrast, photo, me, meCut, live, person, contour, squares, at, mark, paint, pictures: pictures.length, get headTop() { return headTop(); }, wipe() { strokes = []; }};
}

const sheets = new Map();
/** A small canvas of its own for each size, used again and again. */
function sheet(w, h) { const key = `${w}x${h}`; if (!sheets.has(key)) { if (sheets.size > 24) sheets.clear(); sheets.set(key, Object.assign(document.createElement('canvas'), {width: w, height: h})); } const s = sheets.get(key); s.getContext('2d').clearRect(0, 0, w, h); return s; }
let ring = null;
function rim(cut, colour, width) {
  ring ??= [0, 1].map(() => document.createElement('canvas')); const [flat, out] = ring; for (const s of ring) Object.assign(s, {width: 540, height: 960});
  const a = flat.getContext('2d'), b = out.getContext('2d'); a.drawImage(cut, 0, 0, 540, 960); a.globalCompositeOperation = 'source-in'; a.fillStyle = colour; a.fillRect(0, 0, 540, 960);
  for (let i = 0; i < 24; i++) b.drawImage(flat, Math.cos(i * PI / 12) * width * 1.5, Math.sin(i * PI / 12) * width * 1.5); return out;
}

/** The sample pictures of the library's pages: places drawn for it. */
const SAMPLES = ['dish', 'cafe', 'living-room', 'kitchen', 'house', 'bag'].map(name => `/library/_shared/sample/places/${name}.svg`), GIVEN = /^(\/(projects|library)\/|https:\/\/)/;
export async function load(images, most) {
  const asked = (Array.isArray(images) ? images : []).filter(src => typeof src === 'string' && GIVEN.test(src)).slice(0, most), wanted = asked.length ? asked : SAMPLES;
  const found = await Promise.all(wanted.map(async src => { const image = new Image(); image.src = src; try { await image.decode(); return image; } catch { return null; } })); return found.filter(Boolean);
}

/** One value of a storyboard in the shape of its sample: words plain and short, a figure a figure, an entry with the sample's own keys. */
const shaped = (sample, given, most) => typeof sample === 'number' ? (typeof given === 'number' || typeof given === 'string' && given.trim() ? Number(given) || 0 : 0)
  : typeof sample === 'boolean' ? given === true
  : Array.isArray(sample) ? sample.map((part, i) => shaped(part, given?.[i], most))
  : sample && typeof sample === 'object' ? Object.fromEntries(Object.entries(sample).map(([key, part]) => [key, shaped(part, given?.[key], most)]))
  : clean(given, most);
/** A storyboard's props for a drawing. A list is as long as the one given, eight at most; the lists named in `exact` keep the length of the sample. */
export function propsOf(defaults, props, exact = []) {
  return Object.fromEntries(Object.entries(defaults).map(([key, sample]) => {
    const given = props?.[key];
    if (Array.isArray(sample)) return [key, !Array.isArray(given) || !given.length ? sample : exact.includes(key) ? sample.map((one, i) => shaped(one, given[i], 48)) : given.slice(0, 8).map(one => shaped(sample[0] ?? '', one, 48))];
    if (typeof sample === 'number') return [key, given !== undefined && given !== null && given !== '' && Number.isFinite(Number(given)) ? Number(given) : sample];
    return [key, given === undefined || given === null ? sample : shaped(sample, given, 110)];
  }));
}

export function piece(defaults, drawings, {more, over = false, around = false, shot: films = false, stops = [], stands = STANDS, leaves = false, exact = []} = {}) {
  return async (el, props = defaults, {look, palette, variant} = {}) => {
    const worn = drawings[variant] ? variant : Object.keys(drawings)[0], {draw, beats = []} = drawings[worn];
    const canvas = Object.assign(document.createElement('canvas'), {width: 1080, height: 1920}), c = canvas.getContext('2d'); Object.assign(canvas.style, {display: 'block', width: '100%', height: '100%', objectFit: 'cover'}); el.append(canvas);
    const {images, ...sample} = defaults, p = propsOf(sample, props, exact), life = Number(props?.life) || 0, times = Array.isArray(props?.times) ? props.times : [], said = times.some(Number.isFinite);
    const pictures = images === undefined ? [] : await load(props?.images, 12), film = {live: null, cut: null, held: []}, k = brush(inksOf(palette ?? DEFAULT), worn, facesOf(worn, look), film, pictures); if (more) Object.assign(k, more(k));
    const clockOf = said ? waited(beats, times, Math.max(stands, life)) : t => t, given = typeof props?.shot?.frame === 'function' ? props.shot : null, source = films ? given ?? await sampleShot() : null, held = [];
    const holds = stops.map((s, i) => Number.isFinite(times[i]) ? times[i] : s);      // pipeline/shots.mjs works them out the same way
    el.__dispose = () => { if (source && !given) source.close(); };
    const show = (t, now) => {
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, 1080, 1920); if (films && !now?.live) return;      // a pass that only measures the page has no picture
      if (films) Object.assign(film, {live: now.live, cut: now.cut ?? null, face: now.face, held});
      c.setTransform(3, 0, 0, 3, 0, 0); k.wipe();
      const own = clockOf(t), gone = over && !leaves && life ? part(t, life - .26, .22) : 0, drawnNow = draw(k, p, own, {t, left: life ? life - t : Infinity}), [behind, front] = around ? drawnNow : ['', drawnNow];
      // a thing on the picture leaves the way it came: it drops out of the frame's life with a small hop
      if (gone >= 1) return; c.globalAlpha = 1 - gone; c.translate(0, 26 * gone * gone);
      if (props?.part !== 'front') k.paint(c, behind); if (props?.part !== 'back') k.paint(c, front);
    };
    if (!films) return {seek(t) { show(t, null); }};
    const copy = now => { const still = {face: now?.face}; for (const kind of ['live', 'cut']) if (now?.[kind]) { const s = Object.assign(document.createElement('canvas'), {width: 540, height: 960}); s.getContext('2d').drawImage(now[kind], 0, 0, 540, 960); still[kind] = s; } return still; };
    let turn = Promise.resolve();
    return {seek(t) {
      const now = source.frame(t);
      if (!now?.then) { holds.forEach((s, i) => { if (now?.live && (!held[i] || Math.abs(t - s) < .05)) held[i] = copy(now); }); return show(t, now); }      // a live preview keeps the frames as they pass
      return turn = turn.catch(() => {}).then(async () => { const first = await now; await Promise.all(holds.map(async (s, i) => { held[i] ??= copy(await source.frame(s)); })); show(t, first); });
    }};
  };
}
