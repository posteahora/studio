// The drawing kit of two themes: Comic (this folder) and Manga (library/themes/manga). Comic has three looks: "cover" (thick letters in
// perspective, rays, the person steps out of the frame), "novel" (a page of panels on cream paper, balloons, a narrator's boxes) and
// "half" (the person stays filmed and the drawing walks into the shot). Manga is the fourth way to draw the same things: black ink,
// screens, slanted panels and one colour. The brush, the clock and the person's shot come from library/_shared/sheet.js, which also
// says how a drawing is written:
//
//   export const mount = piece(defaults, {draw(k, p, t, life) {…}, beats: […]}, options);
//   export const mount = piece(defaults, {cover: {draw, beats}, novel: {…}, half: {…}, manga: {…}}, options);
//
// What makes the theme is that pictures and the person are drawn in ink from the video itself (library/_shared/inked.js): k.art is a
// picture of the user's, k.hero the speaker cut out, k.me the speaker in a window.
//
// Colours: K ink, A paper, W white, C the cool colour of fields, Y the warm one of letters, P the accent, D the dark of drawn places.
// `main`, `dark`, `light` and `second` of the video's set are C, K, A and Y; P and D belong to the set or are worked out from it
// (so a path is k.path here and a line k.line).
import {sheet, WHITE, PI, range, hash, part, soft, glide, clamp, hsl, fromHsl, facesFrom, blend, contrast} from '/library/_shared/sheet.js';
import {inked} from '/library/_shared/inked.js';

export * from '/library/_shared/sheet.js';
export const DEFAULT = {main: '#1FB5E8', dark: '#14131F', light: '#FBF3E2', second: '#FFD02E'}, MANGA = {main: '#FF3E86', dark: '#14131F', light: '#FFFFFF', second: '#FFD02E'};
export const LOOKS = ['cover', 'novel', 'half', 'manga'];

/** The accent and the dark of the theme's own sets, by their main and second colour. */
const PAIRS = {'#1FB5E8#FFD02E': ['#FF3E86', '#16205A'], '#2F6BFF#FFB627': ['#F2651A', '#14224F'], '#4C8DF0#CDF03C': ['#1F7A4D', '#1F2D3A'], '#2FA37C#F2C230': ['#D9652B', '#123B33'], '#B98A5E#EBC27A': ['#B5532A', '#3A2318'], '#12A5A8#FFD76B': ['#F0684A', '#0B3B4F'],
  '#6E9FDB#FFD0A0': ['#DB5C86', '#3A2B44'], '#19C8FA#F5FF52': ['#F23DA4', '#101B55'], '#2E5AA8#E8B923': ['#C46F1B', '#1A2C5B'], '#8D939C#FFD400': ['#5F646C', '#2A2C31'], '#7299AC#E3C67C': ['#A8562A', '#2B3F4C'], '#5FB4EA#FFC59C': ['#D9683A', '#244A73']};
export function inksOf({main, dark: K, light: A, second: Y}, look) {
  const one = look === 'manga', [h, s] = hsl(main), pair = PAIRS[`${main}${Y}`.toUpperCase()], P = one ? main : pair?.[0] ?? (s < .16 ? blend(K, A, .4) : fromHsl(h + 135, Math.max(.55, s), .52)), D = one ? K : pair?.[1] ?? blend(K, main, .3);
  const on = back => contrast(back, K) >= contrast(back, WHITE) ? K : WHITE;
  /** The accent for letters on a light ground, darkened until it can be read. */
  let H = P; for (let i = 0; i < 8 && contrast(H, A) < 3; i++) H = blend(H, K, .15);
  return {N: K, K, A, L: A, W: one ? A : WHITE, C: one ? A : main, S: main, accent: P, H, Y, deep: D, on, main};
}

const FACES = {cover: [['Luckiest Guy', 400], ['Comic Neue', 700]], novel: [['Protest Strike', 400], ['Comic Neue', 700]], half: [['Protest Strike', 400], ['Comic Neue', 700]], manga: [['Dela Gothic One', 400, -.02], ['M PLUS Rounded 1c', 800]]};
const own = facesFrom(FACES, ['Luckiest Guy', 'Comic Neue']), japan = facesFrom({manga: FACES.manga}, ['Dela Gothic One', 'M PLUS Rounded 1c']);

/** Drawings of the user's own pictures: a picture is turned into ink once for each manner. */
const drawnOnce = new WeakMap();
function tools(k) {
  const {look, K, A, W, C, accent: P, deep: D, H, Y, on, big, small, T, M, words, wide, sized, wrap, R, F, O, D: line, P: path, oval, clip, poly, g, mark, film, ease, pop} = k;
  const is = (cover, novel, half, manga) => ({cover, novel, half, manga})[look], step = t => Math.floor(t * 9), black = look === 'manga';
  /** Capital letters where the look shouts. */
  const caps = s => look === 'cover' ? String(s).toLocaleUpperCase() : String(s), loud = s => black || look === 'cover' ? caps(s) : String(s).toLocaleUpperCase();
  const colours = {ink: is(W, K, K, K), dim: is(blend(K, W, .7), blend(K, A, .32), blend(K, W, .32), blend(K, W, .32)), hot: is(Y, H, H, H), plate: is(K, A, W, W)};

  // ---------- pictures in ink
  const manner = is({kind: 'colour'}, {kind: 'inks', inks: [D, blend(D, C, .62), blend(C, A, .62), A]}, {kind: 'colour'}, {kind: 'screen', inks: [K, W]});
  const MANNERS = {own: manner, colour: {kind: 'colour'}, dusk: {kind: 'inks', inks: [D, blend(P, D, .35), blend(P, Y, .5), blend(Y, W, .35)]}, night: {kind: 'inks', inks: [K, D, blend(D, C, .5)]}, pale: {kind: 'inks', inks: [blend(C, W, .45), blend(C, W, .75), W]}, screen: {kind: 'screen', inks: [K, W]}};
  const sizeOf = p => [p.videoWidth || p.naturalWidth || p.width, p.videoHeight || p.naturalHeight || p.height];
  const inkOf = (i, how = 'own') => {
    const p = k.held(i); if (!p) return null; let set = drawnOnce.get(p); if (!set) drawnOnce.set(p, set = new Map()); const m = MANNERS[how], key = JSON.stringify(m);
    if (!set.has(key)) { const [w, h] = sizeOf(p), q = Math.min(1, 760 / Math.max(w, h)) * (Math.max(w, h) < 500 ? 760 / Math.max(w, h) : 1); set.set(key, inked(p, {width: w * q, height: h * q, ...m})); } return set.get(key);
  };
  /** The user's picture number i drawn in the ink of the look, filling a box; `how`: colour, dusk, night, pale, screen. */
  const art = (i, x, y, w, h, z = 1, how) => w <= 0 || h <= 0 ? '' : mark(c => { const p = inkOf(i, how); if (p) k.drawn(c, p, x, y, w, h, Math.max(1, z)); else { c.fillStyle = D; c.fillRect(x, y, w, h); } }, x, w);
  // the person in ink, worked out once for a frame
  let shotInk = null, shotCut = null; const wipe = k.wipe; k.wipe = () => { shotInk = shotCut = null; wipe(); };
  const room = [0, 1].map(() => document.createElement('canvas'));
  const liveInk = () => shotInk ??= film.live ? inked(film.live, {width: 540, height: 960, kind: 'colour', tones: 4, keep: .5, colour: 1.12, into: room[0]}) : null;
  const cutInk = () => { if (shotCut || !film.cut) return shotCut; const from = liveInk(), s = room[1]; s.width = 540; s.height = 960; const c = s.getContext('2d'); c.drawImage(from, 0, 0); c.globalCompositeOperation = 'destination-in'; c.drawImage(film.cut, 0, 0, 540, 960); return shotCut = s; };
  /** The speaker cut out, the feet of the picture on the foot of the frame: drawn in ink with a paper edge, filmed in the look "half". */
  const hero = (dx = 0, dy = 0, s = 1, {edge = 5, colour = black ? W : A, ink = look !== 'half', line = 2.2} = {}) => (edge ? k.contour(K, edge + line, dx, dy, s) + k.contour(colour, edge, dx, dy, s) : '')
    + mark(c => { const p = ink ? cutInk() : film.cut; if (p) c.drawImage(p, 180 - 180 * s + dx, 640 - 640 * s + dy, 360 * s, 640 * s); });
  /** The whole shot in ink. */
  const shotDrawn = (dx = 0, dy = 0, s = 1) => mark(c => { const p = liveInk(); if (p) c.drawImage(p, 180 - 180 * s + dx, 320 - 320 * s + dy, 360 * s, 640 * s); });
  /** The speaker in a window, head and shoulders, in front of `behind`. */
  const inWindow = (x, y, w, h, behind = '', {ink = look !== 'half', z = 1} = {}) => clip(x, y, w, h, behind + mark(c => { const p = ink ? cutInk() : film.cut; if (!p) return; const ww = w * z, hh = ww * 16 / 9; c.drawImage(p, x + (w - ww) / 2, y - k.rowFor(ww, h) * ww / 360, ww, hh); }));

  // ---------- ink
  const outline = (points, w = 5, colour = K) => F(points, null, {stroke: colour, sw: w});
  const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  /** A box whose top and foot run up to the right by d. */
  const slant = (x, y, w, h, d = 14) => [[x, y + d], [x + w, y], [x + w, y + h - d], [x, y + h]];
  /** A panel: what is in it, cut to its shape, and its edge. */
  const pane = (points, marks, w = is(5, 4.5, 5, 5)) => poly(points, marks) + outline(points, w);
  const fan = (cx, cy, n, colour, turn = 0, o = 1) => mark(c => { c.save(); c.globalAlpha *= o; c.fillStyle = colour; c.beginPath(); for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI + turn, b = a + PI / n; c.moveTo(cx, cy); c.lineTo(cx + 900 * Math.cos(a), cy + 900 * Math.sin(a)); c.lineTo(cx + 900 * Math.cos(b), cy + 900 * Math.sin(b)); } c.fill(); c.restore(); });
  /** Rays round a point, turning slowly. */
  const rays = (cx, cy, a, b, t = 0, n = 17) => R(-20, -20, 400, 680, a) + fan(cx, cy, n, b, t * .07);
  /** Lines of speed that point at cx, cy and leave an oval free; drawn anew nine times a second, as ink boils. q: how far they have come. */
  const focus = (cx, cy, rx, ry, n, colour, t = 0, wide = .024, q = 1) => mark(c => { const s = step(t) * 31; c.fillStyle = colour; c.beginPath(); for (let i = 0; i < n; i++) { const a = (i + hash(i + s) * .7) / n * 2 * PI, w = wide * (.3 + hash(i * 3 + s)), d = (1 + hash(i * 7 + s) * .35) + (1 - q) * 2.4; c.moveTo(cx + rx * d * Math.cos(a), cy + ry * d * Math.sin(a)); c.lineTo(cx + 900 * Math.cos(a - w), cy + 900 * Math.sin(a - w)); c.lineTo(cx + 900 * Math.cos(a + w), cy + 900 * Math.sin(a + w)); } c.fill(); });
  /** A screen of dots from y down: r0 at its top, r1 at its foot; q lets them grow. */
  const dots = (colour, y, h, r0, r1, {p = 13, q = 1, x = 0, w = 360} = {}) => mark(c => { c.fillStyle = colour; c.beginPath(); for (let j = 0; j * p / 2 <= h; j++) { const r = (r0 + (r1 - r0) * j * p / 2 / h) * clamp(q * 1.6 - .6 * j * p / 2 / h); if (r <= .25) continue; for (let i = 0; i * p <= w + p; i++) { const cx = x + i * p + j % 2 * p / 2, cy = y + j * p / 2; c.moveTo(cx + r, cy); c.arc(cx, cy, r, 0, 7); } } c.fill(); });
  /** Strokes of a pen across a box: the shade of a drawn thing. */
  const hatch = (x, y, w, h, colour = K, gap = 7, width = 1.6, o = 1) => clip(x, y, w, h, mark(c => { c.globalAlpha *= o; c.strokeStyle = colour; c.lineWidth = width; c.beginPath(); for (let i = -h; i < w; i += gap) { c.moveTo(x + i, y + h); c.lineTo(x + i + h, y); } c.stroke(); }));
  /** A balloon with its tail at tx, ty. */
  const balloon = (x, y, a, b, tx, ty, f = W, w = 4) => { const v = Math.sign(ty - y) || 1, d = `M${x - 15} ${y + v * b * .86}Q${(x + tx) / 2 - 4} ${(y + ty) / 2 + v * b * .45} ${tx} ${ty}Q${(x + tx) / 2 + 16} ${(y + ty) / 2 + v * b * .5} ${x + 17} ${y + v * b * .86}Z`, e = `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0Z`; return path(d, f, {stroke: K, sw: w}) + path(e, f, {stroke: K, sw: w}) + line([[x - 12, y + v * b * .9], [x + 14, y + v * b * .9]], f, w + 3); };
  /** A balloon of thought: a cloud and its bubbles. */
  const thought = (x, y, a, b, tx, ty, f = W, w = 4) => { const n = 11, p = range(n).map(i => [x + a * .86 * Math.cos(i / n * 2 * PI), y + b * .8 * Math.sin(i / n * 2 * PI)]), r = Math.min(a, b) * .42; return p.map(([X, Y]) => O(X, Y, r, f, {stroke: K, sw: w * 2})).join('') + p.map(([X, Y]) => O(X, Y, r, f)).join('') + oval(x, y, a * .9, b * .85, f) + [.45, .72, .95].map((q, i) => O(x + (tx - x) * q, y + Math.sign(ty - y) * b + (ty - y - Math.sign(ty - y) * b) * q, 9 - i * 2.4, f, {stroke: K, sw: w * .8})).join(''); };
  /** A jagged burst: r to its points. */
  const spikes = (x, y, rx, ry, n = 15, seed = 1, inner = .74) => range(n * 2).map(i => { const a = i / n * PI - PI / 2, d = i % 2 ? inner + .08 * hash(i + seed) : .92 + .22 * hash(i * 3 + seed); return [x + rx * d * Math.cos(a), y + ry * d * Math.sin(a)]; });
  const burst = (x, y, rx, ry = rx, f = Y, {n = 15, seed = 1, w = 5, drop = 6} = {}) => F(spikes(x + drop, y + drop, rx, ry, n, seed), K) + F(spikes(x, y, rx, ry, n, seed), f, {stroke: K, sw: w});
  const starry = (x, y, r, f = Y, w = 4) => F(range(10).map(i => { const a = i * PI / 5 - PI / 2, d = i % 2 ? r * .46 : r; return [x + d * Math.cos(a), y + d * Math.sin(a)]; }), f, {stroke: K, sw: w});
  const bolt = (x, y, s = 1, f = Y) => g({x: x, y: y, s}, F([[6, -30], [-16, 6], [-2, 6], [-8, 30], [17, -8], [2, -8]], f, {stroke: K, sw: 5}));

  // ---------- letters
  /** Letters with a heavy edge; in manga the edge is of paper. */
  const edged = (x, y, s, size, colour, {e = Math.max(3.4, size * .1), edge = black ? W : K, face = big, ...o} = {}) => words(face, x, y, s, size, edge, {...o, stroke: edge, sw: e}) + words(face, x, y, s, size, colour, o);
  /** Letters cut out of a block: `side` is its colour, n its depth. */
  const block = (x, y, s, size, colour = Y, {side = P, n = Math.round(size * .15), ...o} = {}) => { const at = i => [x - 1.05 * i, y + 1.4 * i]; return words(big, ...at(n), s, size, K, {...o, stroke: K, sw: 6.5}) + range(Math.ceil(n / 1.5)).map(i => words(big, ...at(n - i * 1.5), s, size, side, o)).join('') + words(big, x, y, s, size, colour, {...o, stroke: K, sw: 3.4}) + words(big, x, y, s, size, colour, o); };
  /** The strongest word or figure of a screen in the manner of the look. */
  const shout = (x, y, s, size, colour, {side, ...o} = {}) => is(() => block(x, y, caps(s), size, colour ?? Y, {side: side ?? (colour === W ? C : P), ...o}), () => edged(x, y, s, size, colour ?? Y, o), () => edged(x, y, s, size, colour ?? Y, o), () => edged(x, y, s, size, !colour || colour === Y ? P : colour === W ? K : colour, {e: size * .13, ...o}))();
  /** Words that stand straight on the ground of a full screen. */
  const plainly = (x, y, s, size, colour, o) => is(() => edged(x, y, caps(s), size * .92, colour ?? W, o), () => edged(x, y, s, size, colour ?? W, o), () => T(x, y, s, size, colour ?? K, o), () => edged(x, y, s, size * .9, colour ?? K, o))();
  /** From the middle of a row down to the foot of its letters. */
  const mid = size => size * is(.33, .34, .34, .36);

  // ---------- plates
  const lean = is(-3.5, 0, -1.6, -5);
  /** A plate for words. */
  const plate = (x, y, w, h, f = colours.plate) => w < 6 || h < 6 ? '' : is(
    () => F([[x + 3, y + 3], [x + w + 2, y - 1], [x + w - 2, y + h - 1], [x - 2, y + h + 3]], f, f === K ? {} : {stroke: K, sw: 4}), () => R(x + 4, y + 5, w, h, K) + F(box(x, y, w, h), f, {stroke: K, sw: 3.4}),
    () => R(x + 5, y + 7, w, h, K, 0, .32) + F(box(x, y, w, h), f, {stroke: K, sw: 4}), () => F([[x + 5, y], [x + w + 5, y], [x + w - 5, y + h], [x - 5, y + h]], f, f === K ? {stroke: W, sw: 3} : {stroke: K, sw: 4}))();
  /** Words on a plate as wide as they need. x is its middle, y its top; `a` the second it lands. */
  const tag = (x, y, s, size = 22, {f, c, face = small, h = size * 1.62, room: most = 312, turn = lean, w} = {}) => { const text = face === big ? caps(s) : loud(s), z = Math.min(size, sized(text, size, most - size * 1.1, face)), ww = w ?? wide(text, z, face) + size * 1.1; return g({x: x, y: y + h / 2, turn}, plate(-ww / 2, -h / 2, ww, h, f) + words(face, 0, mid(z) * (face === small ? is(.95, .95, .95, .98) : 1), text, z, c ?? (f && f !== colours.plate ? on(f) : colours.ink), {a: 'middle', fit: ww - 8})); };
  /** How wide such a plate is. */
  const tagWide = (s, size, face = small) => wide(face === big ? caps(s) : loud(s), size, face) + size * 1.1;
  const badge = (x, y, r, s, f = Y) => is(() => burst(x, y, r * 1.16, r * 1.16, f, {n: 11, w: 4, drop: 3}), () => O(x + 2.5, y + 3, r, K) + O(x, y, r, f, {stroke: K, sw: 3.4}), () => O(x + 3, y + 4, r, K, {o: .3}) + O(x, y, r, f, {stroke: K, sw: 4}), () => F(slant(x - r, y - r, 2 * r, 2 * r, 5), f === Y ? P : f, {stroke: K, sw: 4}))() + (typeof s === 'function' ? s(x, y, r) : s === undefined || s === '' ? '' : T(x, y + mid(r * 1.15), s, r * 1.15, black && f === Y ? on(P) : on(f), {a: 'middle', fit: r * 1.7}));
  /** The user's picture in a frame of the look. */
  const shown = (i, x, y, w, h, {z = 1, turn = 0, how, slope = is(0, 0, 0, 10)} = {}) => g({x: x + w / 2, y: y + h / 2, turn}, (look === 'novel' ? '' : F(slant(-w / 2 + 6, -h / 2 + 8, w, h, slope), K, {o: look === 'half' ? .35 : 1})) + pane(slant(-w / 2, -h / 2, w, h, slope), art(i, -w / 2, -h / 2, w, h, z, how)) + (look === 'half' ? outline(box(-w / 2 + 4, -h / 2 + 4, w - 8, h - 8), 3, W) : ''));

  /** A row of a list: a sign or a number in its badge, words, and what it is worth at the end. */
  const row = (t, a, x, y, w, h, s, {sign: mark, value, f, size = h * .5, i = 0, lit = false} = {}) => {
    const room = w - h - 14 - (value === undefined ? 0 : Math.min(w * .4, wide(value, size) + 14)), text = look === 'cover' ? caps(s) : s, z = Math.min(size, sized(text, size, room, small)), plateOf = f ?? (lit ? is(P, Y, Y, K) : is(K, A, W, W)), c = on(plateOf), up = is(-1.2, 0, i % 2 ? 1 : -1, -2.4);
    return thrown(t, a, g({x: x + w / 2, y: y + h / 2, turn: up}, plate(-w / 2, -h / 2, w, h, plateOf) + (mark === undefined ? '' : badge(-w / 2 + h * .5, 0, h * .36, typeof mark === 'number' ? mark : (X, Q, r) => sign(mark, X, Q, r * 1.15, black ? on(P) : on(Y), 4), Y)) + M(-w / 2 + (mark === undefined ? 14 : h + 4), mid(z), text, z, c, {fit: room}) + (value === undefined ? '' : T(w / 2 - 14, mid(size), value, size, black ? lit ? Y : H : is(Y, H, H, H), {a: 'end', fit: w * .4}))), {dx: i % 2 ? 360 : -360});
  };
  /** Several rows of strong words, one under another; the row of the accent takes its own colour. Returns the rows with their size. */
  const thoughts = (text, accent, size, room = 300, most = 4) => { const whole = caps(text), hot = caps(accent ?? ''), at = hot ? whole.indexOf(hot) : -1, cuts = at < 0 ? [[whole, false]] : [[whole.slice(0, at), false], [hot, true], [whole.slice(at + hot.length), false]]; const rows = cuts.filter(([s]) => s.trim()).flatMap(([s, lit]) => wrap(s.trim(), size, room, at < 0 ? most : 2).rows.map(r => [r, lit])); return {rows, size: Math.min(size, ...rows.map(([r]) => sized(r, size, room)))}; };

  // ---------- grounds
  /** The ground of a full screen; cx, cy is where it looks. */
  const scene = (t, {cx = 180, cy = 300, calm = false, f} = {}) => is(
    () => rays(cx, cy, f ?? Y, blend(f ?? Y, W, .5), t) + (calm ? '' : dots(blend(f ?? Y, P, .55), 470, 180, 0, 5.4)),
    () => R(0, 0, 360, 640, A) + pane(box(13, 13, 334, 614), R(0, 0, 360, 640, f ?? C) + (calm ? dots(blend(f ?? C, W, .4), 330, 310, 0, 5) : focus(cx, cy, 150, 130, 56, W, t, .02))),
    () => R(0, 0, 360, 640, A) + fan(cx, cy, 16, blend(A, f ?? Y, .5), t * .05) + dots(blend(A, C, .5), 500, 150, 0, 4.6), () => R(0, 0, 360, 640, W) + (calm ? dots(K, 470, 180, 0, 3, {p: 9}) : focus(cx, cy, 168, 200, 84, K, t, .017)))();
  /** The heading of a full screen, one or two rows; `low` is where its last row ends. */
  const HEAD = is(38, 40, 42, 34), LEAD = is(1.04, 1, 1, 1.12), rowsOf = s => wrap(caps(s), HEAD, 300, 2), low = s => { const w = rowsOf(s); return 132 + (w.rows.length - 1) * w.size * LEAD; };
  const heading = (t, s, a = .05) => { const w = rowsOf(s); return slam(t, a, 180, 120, g({x: 180, y: 120, turn: is(-3, 0, -1.5, -4)}, w.rows.map((r, i) => is(() => block(0, 12 + i * w.size * LEAD, r, w.size, W, {side: C, a: 'middle', n: 5, fit: 304}), () => edged(0, 12 + i * w.size, r, w.size, W, {a: 'middle', fit: 304}), () => T(0, 12 + i * w.size, r, w.size, K, {a: 'middle', fit: 304}), () => edged(0, 12 + i * w.size * LEAD, r, w.size, K, {a: 'middle', fit: 300, e: 6}))()).join(''))); };
  /** Small words on the ground of a full screen. */
  const note = (x, y, s, size = 19, colour, {face = small, ...o} = {}) => is(() => edged(x, y, s, size, colour ?? W, {face, e: 4, ...o}), () => edged(x, y, s, size, colour ?? W, {face, e: 4, ...o}), () => words(face, x, y, s, size, colour ?? K, o), () => edged(x, y, s, size, colour ?? K, {face, e: 4.5, ...o}))();

  // ---------- moves. `a` is the second a move starts
  /** Slams down: from twice its size, past the mark, and the sheet shakes. */
  const slam = (t, a, x, y, marks, d = .2) => { const q = part(t, a, d); if (q <= 0) return ''; const after = t - a - d, bump = after > 0 && after < .3 ? Math.sin(after * 32) * .05 * (1 - after / .3) : 0; return g({x: x, y: y, s: 1 + 1.15 * (1 - q) ** 2 - bump, o: clamp(q * 3)}, g({x: -x, y: -y}, marks)); };
  /** Thrown in from the side, stops dead with a small swing back. */
  const thrown = (t, a, marks, {dx = -360, dy = 0, d = .3} = {}) => { const q = part(t, a, d); if (q <= 0) return ''; const e = k.land(q); return g({x: dx * (1 - e), y: dy * (1 - e)}, marks); };
  /** Opened along a slanted edge from one side: q of it. */
  const opened = (q, marks, {x = 0, y = 0, w = 360, h = 640, from = 'left', tilt = 60} = {}) => { if (q <= 0) return ''; if (q >= 1) return marks; const e = glide(q), X = x - tilt + (w + 2 * tilt) * e; return poly(from === 'left' ? [[x - tilt, y - 9], [X + tilt * .5, y - 9], [X - tilt * .5, y + h + 9], [x - tilt, y + h + 9]] : [[x + w + tilt, y - 9], [2 * x + w - X - tilt * .5, y - 9], [2 * x + w - X + tilt * .5, y + h + 9], [x + w + tilt, y + h + 9]], marks); };
  const enter = (t, a, marks, {x = 180, y = 430, side = -1} = {}) => is(() => slam(t, a, x, y, marks), () => pop(t, a, x, y, marks, .3), () => thrown(t, a, marks, {dx: 0, dy: 220 }), () => thrown(t, a, marks, {dx: 360 * side}))();
  /** Shaken when something lands: how far, in steps of the sheet. */
  const quake = (t, a, much = 7) => t > a && t < a + .3 ? {x: (hash(step(t * 3)) - .5) * 2 * much * (1 - (t - a) / .3), y: (hash(step(t * 3) + 9) - .5) * 2 * much * (1 - (t - a) / .3)} : {};
  /** Little strokes thrown out round a thing that has just landed. */
  const sparks = (t, a, x, y, r = 60, n = 9, colour = K) => { const q = part(t, a, .4); return q <= 0 || q >= 1 ? '' : range(n).map(i => { const w = i / n * 2 * PI + .3, d = r * (.8 + .7 * soft(q)); return line([[x + d * Math.cos(w), y + d * Math.sin(w)], [x + (d + 20 * (1 - q)) * Math.cos(w), y + (d + 20 * (1 - q)) * Math.sin(w)]], colour, 4.5 * (1 - q) + 1, 1, {cap: 'round'}); }).join(''); };
  /** 0 to 1 from second a, and back to 0 at the end of the piece. */
  const stay = (t, a, d, left = Infinity) => ease(t, a, d) * (left < .5 ? glide(clamp((left - .04) / .42)) : 1);
  const bye = (left, marks) => left < .5 ? g({o: clamp((left - .3) / .18)}, marks) : marks;
  /** From the full picture (q 0) to a box (q 1). */
  const between = ([x, y, w, h], q) => [k.mix(0, x, q), k.mix(0, y, q), k.mix(360, w, q), k.mix(640, h, q)];
  /** A window with the speaker as filmed, on its way from the full picture. */
  const frame = (x, y, w, h, q = 1) => (q > .01 ? (look === 'novel' ? '' : R(x + 7 * q, y + 9 * q, w, h, K, 0, look === 'half' ? .35 : 1)) : '') + k.me(x, y, w, h, q) + (q > .01 ? g({o: Math.min(1, q * 4)}, outline(box(x, y, w, h), 6) + (look === 'novel' ? '' : outline(box(x + 5, y + 5, w - 10, h - 10), 4, black ? W : A))) : '');

  // ---------- figures
  /** A bar along a row, v of it full. */
  const gauge = (x, y, w, v, {h = 20, colour = Y, back = W} = {}) => { const d = is(5, 0, 0, 8), shape = [[x + d, y], [x + w + d, y], [x + w - d, y + h], [x - d, y + h]], f = black ? P : colour; return (look === 'half' ? '' : g({x: 3, y: 4}, F(shape, K))) + poly(shape, R(x - 10, y, w + 20, h, back) + R(x - 10, y, (w + 20) * clamp(v), h, f) + (black ? hatch(x + (w + 20) * clamp(v) - 10, y, w + 20, h, K, 6, 1.3) : dots(blend(f, K, .28), y + h * .5, h * .5, .6, 2.1, {p: 6, x: x - 10, w: (w + 20) * clamp(v)}))) + outline(shape, 4); };
  /** A column from its foot, h high, q of it. */
  const column = (x, foot, w, h, q, colour = Y) => { const hh = h * q; if (hh < 2) return ''; const f = black ? colour === Y ? P : W : colour, d = is(9, 0, 0, 0), front = box(x, foot - hh, w, hh); return (d ? F([[x + w, foot - hh], [x + w + d, foot - hh - d], [x + w + d, foot - d], [x + w, foot]], blend(f, K, .4), {stroke: K, sw: 4}) + F([[x, foot - hh], [x + d, foot - hh - d], [x + w + d, foot - hh - d], [x + w, foot - hh]], blend(f, W, .45), {stroke: K, sw: 4}) : look === 'half' ? R(x + 5, foot - hh + 6, w, hh - 6, K, 0, .28) : '') + poly(front, R(x, foot - hh, w, hh, f) + (black && f === W ? hatch(x, foot - hh, w, hh, K, 8, 1.8) : dots(blend(f, K, .25), foot - Math.min(hh, 90), Math.min(hh, 90), 0, 3.2, {p: 8, x, w}))) + outline(front, 4.5); };
  /** A sign drawn with a pen: check, cross, plus, arrow, heart, clock, pin, star, bell, eye, play, cart, lock, home, chat, up, down, bolt. */
  const sign = (name, x, y, s = 30, colour = K, w = 4.6) => { const d = SIGNS[name] ?? SIGNS.check; return g({x: x, y: y, s: s / 24}, path(d[0], d[1] ? colour : null, {stroke: colour, sw: w * 24 / s}) + (d[2] ? path(d[2], null, {stroke: d[1] ? on(colour) : colour, sw: w * 20 / s}) : '')); };

  return {PI, P, D, path, is, caps, loud, black, ink: colours, art, hero, shotDrawn, inWindow, outline, box, slant, pane, rays, fan, focus, dots, hatch, balloon, thought, spikes, burst, starry, bolt, edged, block, shout, plainly, mid, lean, plate, tag, tagWide, badge, shown, row, thoughts, scene, heading, low, note, slam, thrown, opened, enter, quake, sparks, stay, bye, between, frame, gauge, column, sign, line, step};
}
const SIGNS = {check: ['M-10 1L-3 8L11 -8'], cross: ['M-8 -8L8 8M8 -8L-8 8'], plus: ['M0 -10V10M-10 0H10'], minus: ['M-10 0H10'], arrow: ['M-11 0H9M1 -9L10 0L1 9'], up: ['M0 11V-9M-9 -1L0 -10L9 -1'], down: ['M0 -11V9M-9 1L0 10L9 1'], heart: ['M0 11C-20 -2 -11 -14 0 -5C11 -14 20 -2 0 11Z', 1], clock: ['M-11 0A11 11 0 1 0 11 0A11 11 0 1 0 -11 0', 0, 'M0 -6V0L5 3'],
  pin: ['M0 12C-12 -1 -9 -12 0 -12S12 -1 0 12Z', 1], star: ['M0 -12L3.5 -4L12 -3.4L5.6 2.2L7.6 10.8L0 6.2L-7.6 10.8L-5.6 2.2L-12 -3.4L-3.5 -4Z', 1], bell: ['M-10 7C-6 3 -8 -11 0 -11S6 3 10 7ZM-3 11H3', 1], eye: ['M-12 0C-6 -9 6 -9 12 0C6 9 -6 9 -12 0Z', 0, 'M-2 0A2 2 0 1 0 2 0A2 2 0 1 0 -2 0'], play: ['M-7 -10L11 0L-7 10Z', 1], cart: ['M-12 -9H-8L-5 5H8L11 -5H-7M-4 10V10.1M7 10V10.1'], lock: ['M-8 -1H8V11H-8ZM-5 -1V-6C-5 -13 5 -13 5 -6V-1'],
  home: ['M-11 0L0 -11L11 0M-8 -2V10H8V-2'], chat: ['M-11 -9H11V5H0L-6 11V5H-11Z'], bolt: ['M3 -12L-7 2H-1L-3 12L7 -3H1Z', 1], save: ['M-7 -11H7V11L0 5L-7 11Z', 1], question: ['M-6 -5C-6 -13 7 -12 6 -4C5 0 0 0 0 5M0 10V10.2'], alert: ['M0 -11V4M0 10V10.2'], flag: ['M-7 12V-11H9L4 -5L9 1H-7'], bag: ['M-9 -5H9L10 11H-10ZM-5 -5C-5 -13 5 -13 5 -5']};

const made = sheet({fallback: DEFAULT, inks: (palette, look) => inksOf(look === 'manga' && palette === DEFAULT ? MANGA : palette, look), faces: (look, asked) => (look === 'manga' ? japan : own)(look, asked), tools, brush: {lead: 1.04, aside: 14, room: 276}});
/** A drawing for every look, or one of its own for each. */
export const piece = Object.assign((defaults, drawing, options) => made(defaults, Object.fromEntries(LOOKS.map(look => [look, drawing[look] ?? drawing])), options), {brush: made.brush});
/** The same piece in the theme Manga: its files hand their drawing on with this. */
export const inManga = mount => (el, props, worn) => mount(el, props, {...worn, variant: 'manga'});
