// The drawing sheet: the brush, the clock and the person's shot, for themes whose pieces are drawn on a canvas of 360 x 640.
//
// A theme's kit.js adds what is its own (colours, faces, furniture) and hands the rest on:
//
//   export const piece = sheet({fallback: DEFAULT, inks: inksOf, faces: facesOf, more: furniture});
//   export const mount = piece(defaults, {look: {draw, beats}, ...}, options);
//
// `draw(k, p, t, life)` answers the frame at second t; `beats` are the drawing's own seconds at which each of props.times lands.
// A drawing is put together from tools that answer a mark, a short string that stands for one stroke of the brush:
// k.R(...) + k.T(...) + k.clip(...). The marks are painted in their order. Words of a storyboard are only ever drawn, never
// written into a mark.
//
// options   over     stands on the picture: no ground, and leaves by itself at the end of its life. draw may answer [behind, in
//                    front] ("behind": "around" in the storyboard; around: true)
//           more     adds tools to k for this piece
//           shot     shows the person's own video: k.live, k.me and k.person draw it; meta says `person: true` for the cut-out
//           exact    names of the lists that always have as many entries as their sample
//           stops    seconds at which the video is held, the same list as `freeze` in the piece's meta: k.at(i, marks)
import {blend, contrast} from '/library/_shared/palette.js';
import {clamp, headOf, plain as clean, sampleShot} from '/library/_shared/common/moments/pieces/_kit.js';
import {PHOTOS} from '/library/_shared/samples.js';
import {waited} from '/library/_shared/timed.js';
import {countUp} from '/library/_shared/counted.js';

export {blend, clamp, contrast, countUp};
export const WHITE = '#FFFFFF', STANDS = 4, PI = Math.PI;
export const mix = (a, b, q) => a + (b - a) * q, range = n => Array.from({length: Math.max(0, Math.floor(n))}, (_, i) => i);
/** How far something that starts at second `a` and takes `d` has got at `t`, 0 to 1, evenly. */
export const part = (t, a, d) => clamp((t - a) / d);
export const soft = x => 1 - (1 - x) ** 4, glide = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
/** Past the mark and back: how things land. */
export const land = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
export const hash = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

// ---------------------------------------------------------------- colours
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
export function hsl(hex) { const [r, g, b] = rgb(hex), hi = Math.max(r, g, b), lo = Math.min(r, g, b), l = (hi + lo) / 2, d = hi - lo; if (!d) return [0, 0, l]; return [60 * (hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4), d / (1 - Math.abs(2 * l - 1)), l]; }
export function fromHsl(h, s, l) { const a = clamp(s) * Math.min(l, 1 - l), f = n => { const q = (n + h / 30) % 12; return Math.round(255 * clamp(l - a * Math.max(-1, Math.min(q - 3, 9 - q, 1)))).toString(16).padStart(2, '0'); }; return `#${f(0)}${f(8)}${f(4)}`.toUpperCase(); }
/** A lit and a shaded side of one colour, turned a little to yellow and to blue as pixel artists do. */
export const lit = (c, q = .5) => { const [h, s, l] = hsl(c); return fromHsl(h, Math.min(1, s * 1.05), l + (1 - l) * q); }, shaded = (c, q = .3) => { const [h, s, l] = hsl(c); return fromHsl(h, Math.min(1, s * 1.08), l * (1 - q)); };
export const farther = (a, b) => { const d = Math.abs(a - b) % 360; return Math.min(d, 360 - d); };

let ruler = null;
const measured = new Map(), optical = new Map();
const rule = (words, px, font, weight) => { ruler ??= document.createElement('canvas').getContext('2d'); ruler.font = `${weight} ${px}px "${font}"`; return ruler.measureText(words).width / px; };
/** Some faces (DM Sans, Source Serif 4) draw small letters wider than large ones, so their words are measured at the size they are set in. */
const sizeFor = (size, font, weight) => { const key = `${weight}|${font}`; let own = optical.get(key); if (own === undefined) optical.set(key, own = Math.abs(rule('hamburgefonstiv', 14, font, weight) / rule('hamburgefonstiv', 100, font, weight) - 1) > .01); return own ? Math.min(100, Math.max(8, Math.round(size))) : 100; };
export function widthOf(words, size, font, weight, ls = 0) {
  const px = sizeFor(size, font, weight), key = `${weight}|${font}|${px}|${words}`; let w = measured.get(key);
  if (w === undefined) { w = rule(words, px, font, weight); if (measured.size > 2000) measured.clear(); measured.set(key, w); }
  return (w + ls * words.length) * size;
}/** The faces of a theme's looks, {look: [[family, weight, spacing], [family, weight, spacing]]}: the first for titles and figures, the second for
 *  the rest. A video that names faces of its own ("style") gets those, set so that they fill the same places. `own` is the pair named in theme.json.
 *  `weights` says how heavy another face is set, {family: weight} or {family: [first, second]}; without it, 800 and 700. */
export const facesFrom = (table, own, weights = {}, sample = 'Tres errores 38') => (look, asked) => {
  const pair = table[look] ?? Object.values(table)[0], name = s => String(s).replace(/["\\]/g, '');
  return ['head', 'body'].map((key, i) => {
    const [font, weight, ls = 0] = pair[i], want = name(asked?.[key] ?? own[i]); if (want === own[i]) return {font, weight, ls, scale: 1};
    const w = [weights[want]].flat()[i] ?? [weights[want]].flat()[0] ?? (i ? 700 : 800), scale = clamp(widthOf(sample, 1, font, weight, ls) / widthOf(sample, 1, want, w), .8, 1.7); return {font: want, weight: w, ls: 0, scale};
  });
};

/** One word never takes the whole width of the frame, however short its row is: three quarters of it at most. */
const ONE = 268, alone = s => !/\s/.test(String(s).trim());
/** `accents` helps a face whose capitals have no room for an accent: {font, narrow, tall, signs} (see the kit of game). `edge` is the width of an outline, `lead` the step between rows.
 *  `aside` moves everything that stands clear of both edges to the left by so much, away from the apps' buttons on the right, and leaves what runs
 *  to an edge (grounds, bands, full pictures) where it is; `room` is the widest a line of words may be. */
export function brush(C, look, faces, film, pictures, {accents, edge: EDGE = 6, lead: LEAD = 1.02, aside: ASIDE = 0, room: ROOM = 360} = {}) {
  const {N, W} = C; let strokes = [];
  const {font: OWN, narrow, tall: TALL = {}, signs: SIGNS = []} = accents ?? {};
  /** `x` and `w` say how wide the stroke is; without them it is taken for a ground and stays where it is. */
  const mark = (stroke, x, w) => `\u0001${strokes.push(ASIDE && w !== undefined ? c => moved(c, stroke, x, w) : stroke) - 1};`;
  const paint = (c, marks) => { for (const [, i] of String(marks).matchAll(/\u0001(\d+);/g)) strokes[i](c); };
  // how far what is inside has still to go: a window moves with all that is in it
  let left = ASIDE;
  const moved = (c, stroke, x, w) => {
    const m = c.getTransform(), a = (m.a * x + m.e) / 3, b = (m.a * (x + w) + m.e) / 3, by = left * clamp((Math.min(a, b, 360 - a, 360 - b) - 2) / 10); if (by <= 0) return stroke(c);
    const had = left; left -= by; c.setTransform(m.a, m.b, m.c, m.d, m.e - by * 3, m.f); stroke(c); c.setTransform(m); left = had;
  };
  const saved = (c, draw) => { c.save(); draw(); c.restore(); };
  const [big, small] = faces;

  // ---------- words
  /** One line. `colour` may be a function of the canvas that answers a pattern. `fit` is the room it has: a longer one is set smaller. `of` is the whole line while it is still being typed. */
  const words = (face, x, y, s, size, colour, {a = 'start', fit = a === 'middle' ? 2 * Math.min(x - 16, 344 - x) : a === 'end' ? x - 16 : 344 - x, stroke, sw = 0, o = 1, of = s, ls = face.ls, weight = face.weight, font = face.font} = {}) => {
    const all = String(s), whole = String(of); if (!all || o <= 0) return ''; fit = Math.min(fit, alone(whole) ? ONE : ROOM);
    let z = size * (font === face.font ? face.scale : 1); const wide = widthOf(whole, z, font, weight, ls); if (wide > fit) z *= Math.max(1, fit) / wide;
    // a small line too long for the wide eight-bit letters is written in the narrow pixel face, not in tiny ones
    if (font === OWN && face === small && z < size * .74) { font = narrow; z = Math.min(size * 1.55, Math.max(1, fit) / widthOf(whole, 1, font, weight, ls)); }
    const w = widthOf(whole, z, font, weight, ls), left = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x, own = font === OWN;
    return mark(c => saved(c, () => {
      c.globalAlpha *= Math.min(1, o); c.font = `${weight} ${z}px "${font}"`; c.letterSpacing = `${ls * z}px`; c.textAlign = 'left'; c.lineJoin = 'round'; c.fillStyle = typeof colour === 'function' ? colour(c) : colour; if (stroke) { c.strokeStyle = stroke; c.lineWidth = sw * 2; }
      const plain = own ? [...all].map(ch => TALL[ch]?.[0] ?? ch).join('') : all, u = z / 8, dots = own ? [...all].flatMap((ch, i) => TALL[ch] ? SIGNS[TALL[ch][1]].map(([dx, dy]) => [left + (i * 8 + dx) * u, y - z * .875 - u * .4 + dy * u]) : []) : [];
      if (stroke) { c.strokeText(plain, left, y); for (const [dx, dy] of dots) c.strokeRect(dx, dy, u, u); }
      c.fillText(plain, left, y); for (const [dx, dy] of dots) c.fillRect(dx, dy, u + .2, u + .2);
    }), left, w);
  };
  const T = (x, y, s, size, colour, o) => words(big, x, y, s, size, colour, o), M = (x, y, s, size, colour, o) => words(small, x, y, s, size, colour, o);
  const wide = (s, size, face = big) => widthOf(String(s), size * face.scale, face.font, face.weight, face.ls);
  /** The size at which a line fits its room. */
  const sized = (s, size, room, face = big) => { const w = wide(s, size, face), most = Math.min(room, alone(s) ? ONE : ROOM); return w > most ? size * most / w : size; };
  /** Words with a thick outline and a drop below: they stand on any picture. */
  const X = (x, y, s, size, colour, {e = EDGE, edge = N, face = big, ...o} = {}) => words(face, x, y + e * .7, s, size, edge, {...o, stroke: edge, sw: e}) + words(face, x, y, s, size, colour, o);
  /** A phrase in as many rows as it needs, two at most unless told: {rows, size}. The size gives way only when the rows are used up. */
  const wrap = (s, size, room = 304, most = 2, face = big) => {
    const all = String(s).trim().split(/\s+/), split = n => { if (n === 1 || all.length < n) return [all.join(' ')]; let best = null; const go = (from, left, rows) => { if (left === 1) { const out = [...rows, all.slice(from).join(' ')], most = Math.max(...out.map(r => wide(r, 1, face))); if (!best || most < best.most) best = {most, out}; return; } for (let i = from + 1; i <= all.length - left + 1; i++) go(i, left - 1, [...rows, all.slice(from, i).join(' ')]); }; go(0, n, []); return best.out; };
    for (let n = 1; n <= most; n++) { const rows = split(n), z = Math.min(...rows.map(r => sized(r, size, room, face))); if (z > size * .86 || n === most || rows.length < n) return {rows, size: z}; }
  };
  /** The same drawn with T, M or X (`with`): y is the foot of the first row; `up` makes it the foot of the last. */
  const lines = (draw, x, y, s, size, colour, {room = 304, most = 2, lead = LEAD, up = false, q = 1, ...o} = {}) => { const face = draw === M ? small : o.face ?? big, w = wrap(s, size, room, most, face), n = w.rows.length; let shown = q >= 1 ? Infinity : Math.floor(q * w.rows.join('').length); return w.rows.map((row, i) => { const seen = [...row].slice(0, Math.max(0, shown)).join(''); shown -= [...row].length; return draw(x, y + (up ? i - n + 1 : i) * w.size * lead, seen, w.size, colour, {...o, of: row, fit: room}); }).join(''); };
  /** Letters of light and shade, one over the other: the arcade's title. */
  const stack = (x, y, s, size, colours, d = 5, o = {}) => words(big, x, y + colours.length * d, s, size, N, {...o, stroke: N, sw: 6}) + colours.map((c, i) => words(big, x, y + (colours.length - 1 - i) * d, s, size, c, o)).join('');

  // ---------- shapes
  const R = (x, y, w, h, colour, r = 0, o = 1) => w <= 0 || h <= 0 || o <= 0 ? '' : mark(c => saved(c, () => { c.globalAlpha *= Math.min(1, o); c.fillStyle = colour; if (r) { c.beginPath(); c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); c.fill(); } else c.fillRect(x, y, w, h); }), x, w);
  const way = (d, points) => { const p = new Path2D(typeof d === 'string' ? d : undefined); if (points) { points.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath(); } return p; };
  const shape = (make, colour, {stroke, sw = 0, o = 1, q = 1, long = 0, dash, cap = 'round', under = false} = {}, x, w) => o <= 0 || q <= 0 ? '' : mark(c => saved(c, () => {
    const p = make(); c.globalAlpha *= Math.min(1, o); c.lineJoin = 'round'; c.lineCap = cap; const line = () => { if (!stroke) return; c.strokeStyle = stroke; c.lineWidth = sw; if (dash) c.setLineDash(dash); else if (q < 1) c.setLineDash([long * q, long * 2]); c.stroke(p); };
    if (under) line(); if (colour) { c.fillStyle = colour; c.fill(p); } if (!under) line();
  }), x, w);
  const span = points => { const xs = points.map(p => p[0]), x = Math.min(...xs); return [x, Math.max(...xs) - x]; };
  /** A filled path of an SVG, a polygon, a circle. `stroke` and `sw` draw an edge, `under` puts it behind the fill. */
  const P = (d, colour, o) => shape(() => way(d), colour, o, ...(ASIDE ? spanOf(d) : [])), F = (points, colour, o) => shape(() => way(null, points), colour, o, ...span(points));
  const O = (x, y, r, colour, o) => r <= 0 ? '' : shape(() => { const p = new Path2D(); p.arc(x, y, r, 0, 7); return p; }, colour, o, x - r, 2 * r);
  const oval = (x, y, rx, ry, colour, o = 1, turn = 0) => mark(c => saved(c, () => { c.globalAlpha *= o; c.fillStyle = colour; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), turn, 0, 7); c.fill(); }), x - rx, 2 * rx);
  /** A line drawn along its way, `q` of it. `points` are its corners. */
  const lengthOf = points => points.slice(1).reduce((n, p, i) => n + Math.hypot(p[0] - points[i][0], p[1] - points[i][1]), 0);
  const D = (points, colour, width, q = 1, {dash, cap = 'butt', o = 1} = {}) => q <= 0 ? '' : dash
    ? mark(c => saved(c, () => { c.globalAlpha *= o; c.strokeStyle = colour; c.lineWidth = width; c.lineCap = cap; c.lineJoin = 'round'; c.setLineDash(dash); c.beginPath(); cutAt(points, q).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); }), ...span(points))
    : mark(c => saved(c, () => { c.globalAlpha *= o; c.strokeStyle = colour; c.lineWidth = width; c.lineCap = cap; c.lineJoin = 'round'; c.beginPath(); cutAt(points, q).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); }), ...span(points));
  /** The first `q` of a line of corners. */
  const cutAt = (points, q) => { if (q >= 1) return points; let left = lengthOf(points) * q; const out = [points[0]]; for (let i = 1; i < points.length; i++) { const [a, b] = [points[i - 1], points[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d >= left) { const s = d ? left / d : 0; out.push([mix(a[0], b[0], s), mix(a[1], b[1], s)]); return out; } out.push(b); left -= d; } return out; };
  /** The point `q` of the way along it. */
  const along = (points, q) => cutAt(points, clamp(q)).at(-1);
  /** A smooth line through bezier corners, as many short ones. */
  const curve = (...beziers) => beziers.flatMap(([a, b, c, d], j) => range(25).slice(j ? 1 : 0).map(i => { const q = i / 24, r = 1 - q; return [0, 1].map(n => r ** 3 * a[n] + 3 * r * r * q * b[n] + 3 * r * q * q * c[n] + q ** 3 * d[n]); }));
  const inside = (add, marks, x, w) => marks ? mark(c => saved(c, () => { const p = new Path2D(); add(p); c.clip(p); paint(c, marks); }), x, w) : '';
  const clip = (x, y, w, h, marks, r = 0) => w <= 0 || h <= 0 ? '' : inside(p => r ? p.roundRect(x, y, w, h, r) : p.rect(x, y, w, h), marks, x, w);
  const round = (x, y, r, marks) => r <= 0 ? '' : inside(p => p.arc(x, y, r, 0, 7), marks, x - r, 2 * r);
  const poly = (points, marks) => inside(p => p.addPath(way(null, points)), marks, ...span(points));
  /** Moved, scaled and turned round a point; `o` lets the picture under it through. */
  const g = ({x = 0, y = 0, s = 1, sx = s, sy = s, turn = 0, at = [0, 0], o = 1}, marks) => o <= 0 || !marks || sx === 0 || sy === 0 ? '' : mark(c => saved(c, () => { c.globalAlpha *= Math.min(1, o); c.translate(at[0] + x, at[1] + y); if (turn) c.rotate(turn * PI / 180); c.scale(sx, sy); c.translate(-at[0], -at[1]); paint(c, marks); }));
  /** A picture of squares: rows of letters, each the name of a colour. */
  const px = (rows, x, y, u, colours) => mark(c => rows.forEach((row, j) => { let i = 0; while (i < row.length) { let e = i; while (row[e] === row[i]) e++; const colour = colours[row[i]]; if (colour) { c.fillStyle = colour; c.fillRect(x + i * u, y + j * u, (e - i) * u + .3, u + .3); } i = e; } }), x, (rows[0]?.length ?? 0) * u);

  // ---------- moves. `a` is always the second a move starts
  const come = (t, a, d = .4) => soft(part(t, a, d)), ease = (t, a, d = .5) => glide(part(t, a, d));
  /** Jumps in from below, as a hero does: up past its place and down onto it. */
  const hop = (t, a, marks, {far = 60, d = .5} = {}) => { const q = part(t, a, d); return q <= 0 ? '' : g({y: q >= 1 ? 0 : far * (1 - q) - Math.sin(q * PI) * far * .55, o: Math.min(1, q * 5)}, marks); };
  const drop = (t, a, marks, {far = 420, d = .42} = {}) => { const q = part(t, a, d); if (q <= 0) return ''; const fall = q < .62 ? (q / .62) ** 2 : 1 - Math.abs(Math.sin((q - .62) / .38 * PI)) * .06; return g({y: -far * (1 - fall)}, marks); };
  const pop = (t, a, x, y, marks, d = .38) => { const q = part(t, a, d); return q <= 0 ? '' : g({at: [x, y], s: Math.max(.001, land(q)), o: Math.min(1, q * 4)}, marks); };
  const slide = (t, a, dx, dy, marks, d = .42) => { const q = come(t, a, d); return q <= 0 ? '' : g({x: dx * (1 - q), y: dy * (1 - q), o: Math.min(1, q * 3)}, marks); };
  /** Letters as they are typed, one after the other. */
  const typed = (s, t, a, speed = 26) => [...String(s)].slice(0, Math.max(0, Math.floor((t - a) * speed))).join('');
  const blink = (t, speed = 2) => Math.floor(t * speed * 2) % 2 === 0;
  /** Shaken for a moment when something lands at second a: how far, in steps of the sheet. */
  const shake = (t, a, much = 6) => t > a && t < a + .28 ? Math.round(Math.sin((t - a) * 90) * much * (1 - (t - a) / .28)) : 0;
  const flash = (t, a, o = .8, colour = W) => t < a ? '' : R(0, 0, 360, 640, colour, 0, o * (1 - part(t, a, .22)));

  // ---------- pictures and the person
  const drawn = (c, picture, x, y, w, h, z = 1, [fx, fy] = [.5, .42]) => { const iw = picture.videoWidth || picture.naturalWidth || picture.width, ih = picture.videoHeight || picture.naturalHeight || picture.height, q = Math.max(w / iw, h / ih) * z, sw = Math.min(iw, w / q), sh = Math.min(ih, h / q); c.drawImage(picture, (iw - sw) * fx, (ih - sh) * fy, sw, sh, x, y, w, h); };
  /** The user's picture number i, filling a box. */
  const photo = (i, x, y, w, h, z = 1) => w <= 0 || h <= 0 ? '' : mark(c => { const own = pictures[i % pictures.length]; if (own) drawn(c, own, x, y, w, h, Math.max(1, z)); else { c.fillStyle = C.N2; c.fillRect(x, y, w, h); } }, x, w);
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
  const squares = (u, x = 0, y = 0, w = 360, h = 640) => mark(c => { if (!film.live) return; const [a, b] = [Math.max(1, Math.round(360 / u)), Math.max(1, Math.round(640 / u))], s = canvasOf(a, b); s.getContext('2d').drawImage(film.live, 0, 0, a, b); saved(c, () => { c.imageSmoothingEnabled = false; c.drawImage(s, x * a / 360, y * b / 640, w * a / 360, h * b / 640, x, y, w, h); }); });
  /** Draws with the video as it was at stop i (options.stops). */
  const at = (i, marks) => mark(c => { const now = {...film}; Object.assign(film, film.held[i] ?? {}); paint(c, marks); Object.assign(film, now); });

  return {C, ...C, look, big, small, T, M, X, words, stack, wide, sized, wrap, lines, R, P, F, O, D, oval, clip, round, poly, inside, g, px, along, curve, lengthOf,
    come, ease, hop, drop, pop, slide, typed, blink, shake, flash, part, soft, glide, land, mix, clamp, range, hash, count: countUp, lit, shaded, blend, contrast, photo, drawn, me, meCut, live, person, contour, squares, at, mark, paint, saved, film, pictures: pictures.length, held: i => pictures[i % pictures.length], get headTop() { return headTop(); }, rowFor, wipe() { strokes = []; }};
}

const spans = new Map();
/** How far a path of an SVG reaches from left to right: [x, width]. */
function spanOf(d) {
  if (typeof d !== 'string') return []; if (spans.has(d)) return spans.get(d);
  const box = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), way = document.createElementNS('http://www.w3.org/2000/svg', 'path'); way.setAttribute('d', d); box.style.cssText = 'position:absolute;width:0;height:0;visibility:hidden'; box.append(way); document.body.append(box);
  const {x, width} = way.getBBox(); box.remove(); if (spans.size > 600) spans.clear(); spans.set(d, [x, width]); return [x, width];
}

const sheets = new Map();
/** A small canvas of its own for each size, used again and again. */
export function canvasOf(w, h) { const key = `${w}x${h}`; if (!sheets.has(key)) { if (sheets.size > 24) sheets.clear(); sheets.set(key, Object.assign(document.createElement('canvas'), {width: w, height: h})); } const s = sheets.get(key); s.getContext('2d').clearRect(0, 0, w, h); return s; }
let ring = null;
function rim(cut, colour, width) {
  ring ??= [0, 1].map(() => document.createElement('canvas')); const [flat, out] = ring; for (const s of ring) Object.assign(s, {width: 540, height: 960});
  const a = flat.getContext('2d'), b = out.getContext('2d'); a.drawImage(cut, 0, 0, 540, 960); a.globalCompositeOperation = 'source-in'; a.fillStyle = colour; a.fillRect(0, 0, 540, 960);
  for (let i = 0; i < 24; i++) b.drawImage(flat, Math.cos(i * PI / 12) * width * 1.5, Math.sin(i * PI / 12) * width * 1.5); return out;
}

const GIVEN = /^(\/(projects|library)\/|https:\/\/)/;
/** The pictures given, or the sample ones of the piece (library/_shared/samples.js). */
export async function load(images, most, samples = PHOTOS) {
  const asked = (Array.isArray(images) ? images : []).filter(src => typeof src === 'string' && GIVEN.test(src)).slice(0, most), wanted = asked.length ? asked : samples;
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

/** The maker of a theme's pieces. `inks(palette)` answers the colours by name (N the dark one and W white among them), `faces(look, asked)` the two
 *  faces, `tools(k)` what the theme adds to the brush, `brush` the options of brush() above. */
export const sheet = ({fallback, inks, faces, tools, brush: how}) => {
  /** The brush of a look with everything the theme adds; also for drawings that are not pieces of a sheet (the textures of a 3D scene). */
  const tooled = (palette, worn, look, film = {}, pictures = [], frame = false) => { const k = brush(inks(palette ?? fallback, worn), worn, faces(worn, look), film, pictures, {...(typeof how === 'function' ? how(worn) : how), ...(frame ? {} : {aside: 0})}); return tools ? Object.assign(k, tools(k)) : k; };
  return Object.assign(function piece(defaults, drawings, {more, over = false, around = false, shot: films = false, stops = [], stands = STANDS, leaves = false, exact = []} = {}) {
  return async (el, props = defaults, {look, palette, variant, samples} = {}) => {
    const worn = drawings[variant] ? variant : Object.keys(drawings)[0], {draw, beats = []} = drawings[worn];
    const canvas = Object.assign(document.createElement('canvas'), {width: 1080, height: 1920}), c = canvas.getContext('2d'); Object.assign(canvas.style, {display: 'block', width: '100%', height: '100%', objectFit: 'cover'}); el.append(canvas);
    const {images, ...sample} = defaults, p = propsOf(sample, props, exact), life = Number(props?.life) || 0, times = Array.isArray(props?.times) ? props.times : [], said = times.some(Number.isFinite);
    const pictures = images === undefined ? [] : await load(props?.images, 12, samples), film = {live: null, cut: null, held: []}, k = tooled(palette, worn, look, film, pictures, true); if (more) Object.assign(k, more(k));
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
  }, {brush: tooled});
};
