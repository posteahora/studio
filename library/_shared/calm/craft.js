// Paper, scissors and tape for the handmade themes (Grunge, Collage, Newsprint, Lifestyle, Historical): torn and cut edges, tape, dots of a
// print, letters cut from magazines, a pen; and `bench`, which makes a look's whole furniture (hand.js) from the few things that are its own.
//
//   Object.assign(k, light(k), craft(k));
//   k.sheetOf(x, y, w, h, colour, {seed, cut: 'torn' | 'snip' | 'plain', turn, edge})     a piece of paper on its shadow
//   k.piece(x, y, w, h, marks, {seed, cut, ...})     the marks cut to the same edge
//   k.tape(x, y, w, h, turn, colour)      a strip of tape, x and y its middle
//   k.print(x, y, w, h, colour, way)      dots of a print that grow along a way
//   k.ransom(x, y, words, size, {a})      words whose letters were cut from different pages
//   k.scrawl(points, colour, w, q), k.loop(x, y, rx, ry, colour, q), k.wavy(x, y, w, colour, q)      a hand with a pen
import {X as LEFT, WIDE as ROOM} from './hand.js';
import {contrast, glide, hash, mix, part, range, soft, PI} from '/library/_shared/sheet.js';

/** A straight way from a to b as short uneven steps: `rough` is how far a step leaves the line. */
const jag = (a, b, rough, seed) => { const long = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(long / 7)), nx = -(b[1] - a[1]) / (long || 1), ny = (b[0] - a[0]) / (long || 1); return range(n).map(i => { const q = i / n, d = i ? (hash(seed + i * 1.7) - .5) * 2 * rough + Math.sin(seed + i * .7) * rough * .6 : 0; return [mix(a[0], b[0], q) + nx * d, mix(a[1], b[1], q) + ny * d]; }); };
const pathOf = points => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;

export function craft(k) {
  const {R, P, F, O, D, mark, saved, paint, blend} = k;
  /** The edge of a piece as a path of an SVG. */
  const edgeOf = (x, y, w, h, {seed = 1, cut = 'torn', rough = 2.6, grow = 0} = {}) => {
    const [l, t, r, b] = [x - grow, y - grow, x + w + grow, y + h + grow], d = i => cut === 'snip' ? (hash(seed + i * 3.1) - .5) * Math.min(9, w * .05, h * .12) : 0, c = [[l + d(1), t + d(2)], [r + d(3), t + d(4)], [r + d(5), b + d(6)], [l + d(7), b + d(8)]];
    return pathOf(cut === 'torn' ? c.flatMap((p, i) => jag(p, c[(i + 1) % 4], rough, seed * 13 + i * 40)) : c);
  };
  const lying = (x, y, w, h, turn, marks) => turn ? k.g({at: [x + w / 2, y + h / 2], turn}, marks) : marks;
  const sheetOf = (x, y, w, h, colour, {seed = 1, cut = 'torn', turn = 0, edge = null, rough, shade = .26, deep = 3} = {}) => w <= 0 || h <= 0 ? '' : lying(x, y, w, h, turn, k.raised(P(edgeOf(x, y, w, h, {seed, cut, rough, grow: edge ? 3 : 0}), edge ?? colour), {y: deep, b: deep * 2.4, o: shade}) + (edge ? P(edgeOf(x, y, w, h, {seed: seed + 5, cut, rough}), colour) : ''));
  const piece = (x, y, w, h, marks, {seed = 1, cut = 'torn', turn = 0, edge = '#FFFFFF', rough, shade = .28, deep = 3, rim = 3} = {}) => w <= 0 || h <= 0 ? '' : lying(x, y, w, h, turn, k.raised(P(edgeOf(x, y, w, h, {seed, cut, rough, grow: rim}), edge), {y: deep, b: deep * 2.6, o: shade}) + k.within(edgeOf(x, y, w, h, {seed: seed + 5, cut, rough}), marks));
  /** A strip of tape: its ends are torn off in teeth. */
  const tape = (x, y, w, h, turn, colour, o = .82) => { const n = 5, l = -w / 2, r = w / 2, t = -h / 2, teeth = side => range(n * 2 + 1).map(i => [side + (i % 2 ? 3 : 0) * Math.sign(-side), t + h * i / (n * 2)]); return k.g({x, y, turn}, k.raised(F([...teeth(r), ...teeth(l).reverse()], colour, {o}), {y: 1, b: 3, o: .16}) + R(l + 3, t, w - 6, h * .24, '#FFFFFF', 0, .14)); };
  /** Dots of a print: `way` answers how large a dot is at (u, v) of the field, 0 to 1. */
  const print = (x, y, w, h, colour, way, {pitch = 9, o = 1} = {}) => mark(c => saved(c, () => {
    c.globalAlpha *= o; c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = colour; c.beginPath(); const s = pitch * Math.SQRT1_2;
    for (let j = 0; j * s <= h + s; j++) for (let i = j % 2; i * s <= w + s; i += 2) { const r = Math.min(1.1, Math.max(0, way(i * s / w, j * s / h))) * pitch * .66; if (r > .3) { c.moveTo(x + i * s + r, y + j * s); c.arc(x + i * s, y + j * s, r, 0, 7); } }
    c.fill();
  }));
  /** Specks and scratches of an old surface, the same ones in every frame. */
  const specks = (n, colour, {seed = 0, o = .5, big = 1.6, y = 0, h = 640} = {}) => mark(c => saved(c, () => { c.fillStyle = colour; for (let i = 0; i < n; i++) { c.globalAlpha = o * hash(seed + i * 2.3); c.beginPath(); c.ellipse(360 * hash(seed + i), y + h * hash(seed + i + .37), .3 + big * hash(seed + i * 1.9) ** 3, .3 + big * hash(seed + i * 1.1) ** 3, i, 0, 7); c.fill(); } }));
  const scrawl = (points, colour, w = 3, q = 1, o = 1) => D(points, colour, w, q, {cap: 'round', o});
  const loop = (x, y, rx, ry, colour, q = 1, w = 2.6, seed = 0) => scrawl(range(41).map(i => { const a = -2.3 + i / 40 * PI * 2.16, d = 1 + .05 * Math.sin(i * .35 + seed) + i * .0016; return [x + Math.cos(a) * rx * d, y + Math.sin(a) * ry * d]; }), colour, w, q);
  const wavy = (x, y, w, colour, q = 1, sw = 3, a = 2) => scrawl(range(25).map(i => [x + w * i / 24, y + Math.sin(i * 1.3) * a - i * .1]), colour, sw, q);
  /** Words whose letters were cut from different pages. `pages` are [paper, ink] pairs, `faces` other faces to cut from ([family, weight]). */
  const ransom = (x, y, s, size, {a = 'start', fit = 268, pages = k.PAGES, faces = k.CUTS ?? [], seed = 0, q = 1} = {}) => {
    const all = [...String(s).toLocaleUpperCase()], step = ch => ch === ' ' ? .34 : k.wideOf(ch, 1) + .2; let z = size, w = all.reduce((n, ch) => n + step(ch), 0) * z; if (w > fit) { z *= fit / w; w = fit; }
    let u = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x; const seen = Math.ceil(q * all.length);
    return all.map((ch, i) => { const l = step(ch) * z, at = u; u += l; if (ch === ' ' || i >= seen) return ''; const n = Math.floor(hash(seed + i * 1.31 + ch.charCodeAt(0)) * 997), [paper, ink] = pages[n % pages.length], face = faces[(n >> 2) % (faces.length + 1)], turn = (hash(seed + i * 2.7) - .5) * 9, up = (hash(seed + i * 4.1) - .5) * z * .1;
      return k.g({x: at + l / 2, y: y + up, turn}, k.raised(P(edgeOf(-l / 2 + .5, -z * .93, l - 1, z * 1.16, {seed: seed + i, cut: 'snip'}), paper), {y: 1.5, b: 4, o: .3}) + k.words(k.big, 0, 0, ch, z, ink, {a: 'middle', fit: l * .96, ...(face ? {font: face[0], weight: face[1], ls: 0} : {})})); }).join('');
  };
  return {edgeOf, sheetOf, piece, tape, print, specks, scrawl, loop, wavy, ransom, snipped: (x, y, w, h, seed) => edgeOf(x, y, w, h, {seed, cut: 'snip'})};
}

/**
 * A look's furniture from what is its own:
 *   ground(t)                             what lies under everything
 *   slip(x, y, w, h, {i, on, big, t})     the piece that words lie on: a row, a card, the plate under the face
 *   photo(x, y, w, h, marks, {i, big})    how a picture is held
 *   behind(y, q, t)                       what stands behind the cut-out speaker (default: the ground); edge: their outline [colour, width]
 *   window(y) => {box, under, r}          the speaker stays in a picture from y down instead of standing cut out: its place, what lies under it
 *   letters(x, y, s, size, colour, o)     how a title is set, when it is not plain
 *   hi(x, y, w, size, q)                  the mark at the word that matters
 *   number(x, y, n, size)                 a number of a row, its middle at x, y
 *   x: the margin on the left (28); the words end at 296, where the apps' buttons begin; a: 'start' | 'middle', size, lead, up (capitals), top, slipped: true (a title lies on a slip), ink(on) the colour of words on a slip
 */
export function bench(k, own) {
  const {G, K, S, Q, L, W, M, O, P} = k, a = own.a ?? 'middle', X = own.x ?? 28, WIDE = LEFT + ROOM - X, ax = a === 'middle' ? X + WIDE / 2 : X, OUT = X - 12, over = WIDE + 24, top = own.top ?? 100, size0 = own.size ?? 42, lead = own.lead ?? 1, up = s => typeof own.up === 'function' ? own.up(String(s)) : own.up ? String(s).toLocaleUpperCase() : String(s);
  const {slip, photo} = own, onSlip = own.ink ?? (() => k.CK), quiet = own.quiet ?? (() => k.CS);
  const T = (x, y, s, size, colour, o = {}) => k.words(k.big, x, y, up(s), size, colour, o), wide = (s, size, face = k.big) => k.wideOf(face === k.big ? up(s) : s, size, face), wrap = (s, size, room, most, face = k.big) => k.wrapOf(face === k.big ? up(s) : s, size, room, most, face), sized = (s, size, room, face = k.big) => k.sizedOf(face === k.big ? up(s) : s, size, room, face);
  const head = (x, y, s, size, colour = K, {room = WIDE, most = 2, q = 1, ...o} = {}) => { const w = wrap(s, size, room, most); let left = q >= 1 ? Infinity : Math.floor(q * w.rows.join('').length); return w.rows.map((row, i) => { const seen = row.slice(0, Math.max(0, left)); left -= row.length; return k.words(k.big, x, y + i * w.size * lead, seen, w.size, colour, {...o, of: row, fit: 400}); }).join(''); };
  const tall = (s, size = size0, room = WIDE, most = 2) => { const w = wrap(s, size, room, most); return w.rows.length * w.size * lead; };
  const tint = (c, n = .5) => k.blend(c, G, n);
  const stands = (t, y, q = 1, chin) => { const [dy, s] = k.stoodAt(y, q, chin); return k.g({o: q}, (own.behind ?? (() => own.ground(t)))(y, q, t)) + (own.edge && q > .5 ? k.g({o: 2 * q - 1}, k.contour(own.edge[0], own.edge[1], 0, dy, s)) : '') + k.person(0, dy, s) + (own.before && q > 0 ? own.before(y, q, t) : ''); };
  const title = (t, s, {size = size0, y = top, room = own.room ?? (own.slipped ? WIDE - 4 : WIDE)} = {}) => {
    const w = wrap(s, size, room, 2), z = w.size, h = w.rows.length * z * lead;
    const set = own.letters ? w.rows.map((r, i) => own.letters(ax, y + z * .8 + i * z * lead, r, z, K, {a, i, t})).join('') : head(ax, y + z * .8, s, size, own.slipped ? onSlip(false) : K, {room, a});
    return k.in(t, .04, (own.slipped ? slip(OUT, y - 14, over, h + 24, {i: 0, big: true, t}) : '') + set);
  };
  return {
    size: size0, lead, rad: own.rad ?? 0, stroke: own.stroke ?? 2.6, pad: own.pad ?? 18, T, wide, wrap, sized, head, tall, stands, slip, number: own.number, held: photo, mat: (x, y, w, h) => slip(x, y, w, h, {i: 1}), TOYS: own.toys ?? [W, k.second, tint(Q, .4), tint(k.second, .4)], X0: X,
    ground: own.ground, title,
    page(t, {title: s = '', photo: i = null, share = .4, size = size0} = {}) {
      const y0 = s ? top + tall(s, size, own.room ?? (own.slipped ? WIDE - 4 : WIDE)) + (own.slipped ? 24 : 14) : top + 4, py = i === null ? 0 : Math.round(640 * (1 - share)), foot = i === null ? 494 : Math.min(490, py - 20), q = glide(part(t, .1, .7)), [px, pw] = own.wide ? [0, 360] : [OUT, over];
      return {m: own.ground(t) + (i === null || q <= 0 ? '' : k.g({y: (660 - py) * (1 - q)}, photo(px, py, pw, (own.wide ? 646 : 612) - py, k.photo(i, px - 8, py - 8, pw + 16, 660 - py, 1.08 - .08 * soft(part(t, .1, 3))), {i, big: true}))) + (s ? title(t, s, {size}) : ''), x: X, y: y0, w: WIDE, h: foot - y0, ax, a};
    },
    stage(t, {title: s = '', share = .52, size = size0} = {}) {
      const y = Math.round(640 * (1 - share)), stand = own.window?.(y), y0 = s ? top + tall(s, size, own.room ?? (own.slipped ? WIDE - 4 : WIDE)) + (own.slipped ? 20 : 10) : top, q = glide(part(t, 0, .7)), end = stand?.box ?? [0, y, 360, 640 - y], box = [mix(0, end[0], q), mix(0, end[1], q), mix(360, end[2], q), mix(640, end[3], q)];
      const m = own.window ? own.ground(t) + stand.under + k.clip(...box, k.window(...box, 1), stand.r ?? 0) : k.live() + stands(t, y + 22, q);
      return {m: (q < 1 && own.window ? k.live() : '') + (own.window && q < 1 ? k.g({o: q}, m) : m) + (s ? title(Math.max(0, t - .3), s, {size}) : ''), x: X, y: y0, w: WIDE, h: y - 8 - y0, ax, a, win: end};
    },
    row(x, y, w, h, {n, head: s, sub, value, on = false, q = 1}) {
      const v = Math.min(h - 7, 78), t0 = y + (h - v) / 2, i = Math.round(y / 40), l = n === undefined ? x + 14 : x + 56, base = t0 + v / 2 + (sub ? -1 : size0 * .19), room = x + w - 12 - l - (value ? 90 : 0), ink = onSlip(on);
      return slip(x - 4, t0, (w + 8) * mix(.86, 1, q), v, {i, on}) + (n === undefined ? '' : own.number(x + 28, t0 + v / 2, n, 30, on)) + T(l, base, s, own.rowSize ?? 27, ink, {fit: room}) + (sub ? M(l, base + 22, sub, 18, quiet(on), {fit: room}) : '') + (value ? T(x + w - 12, base, value, own.rowSize ?? 27, on ? ink : k.CP, {a: 'end', fit: 86}) : '');
    },
    panel: (x, y, w, h, {on = false} = {}) => slip(x, y, w, h, {i: Math.round(x + y), on, card: true}),
    inkOf: on => onSlip(on), quietOf: on => quiet(on),
    tag(x, y, s, size = 18, {f = Q, c, a: at = 'start', room = WIDE} = {}) { const z = k.sizedOf(s, size, room - size * 1.6, k.small), w = k.wideOf(s, z, k.small) + size * 1.6, l = at === 'middle' ? x - w / 2 : at === 'end' ? x - w : x; return (own.label ?? ((X, Y, w, h, f) => k.sheetOf(X, Y, w, h, f, {cut: own.cut ?? 'snip', seed: w, shade: .3})))(l, y - size * 1.24, w, size * 1.78, f) + M(l + w / 2, y, s, z, c ?? k.on(f), {a: 'middle', fit: w}); },
    hi: own.hi ?? ((x, y, w, size, q = 1) => k.wavy(x, y + size * .16, w, k.second, q, 4)),
    pic: (i, x, y, w, h) => photo(x + 3, y + 3, w - 6, h - 6, k.photo(i, x - 4, y - 4, w + 8, h + 8), {i}),
    cardOf: (x, y, w, h, t) => slip(x - 6, y - 4, w + 12, h + 8, {i: 2, plate: true, t}),
    arrive: own.arrive ?? ((q, x, y, w, h, marks) => k.g({y: (650 - y) * (1 - q), at: [180, y], turn: (own.lean ?? 3) * (1 - q)}, marks)),
    bar: own.bar ?? ((x, y, w, h, q, {i = 0, on = false} = {}) => R0(k, x, y, w, h, L) + (q > .02 ? P(k.edgeOf(x, y, w * q, h, {seed: i + 2, cut: own.cut ?? 'snip', rough: 1.2}), on ? Q : k.hues[(i + 1) % k.hues.length]) : '')),
    col: own.col ?? ((x, foot, w, h, q, {on = false} = {}) => h * q < 3 ? '' : k.raised(P(k.edgeOf(x, foot - h * q, w, h * q, {seed: x, cut: own.cut ?? 'snip', rough: 1.4}), on ? Q : k.B), {y: 1, b: 3, o: .2})),
    ring: own.ring ?? ((x, y, r, q, {w = 20} = {}) => O(x, y, r, null, {stroke: L, sw: w}) + (q > 0 ? P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: Q, sw: w, cap: 'butt'}) : '')),
    ...(own.more ?? {}),
  };
}
const R0 = (k, x, y, w, h, c) => k.R(x, y, w, h, c, 0);
/** A colour made darker until words in it read on `on`. */
export const firm = (blend, c, on, want = 4.2) => { let out = c; for (let i = 0; i < 9 && contrast(out, on) < want; i++) out = blend(out, '#000000', .13); return out; };
