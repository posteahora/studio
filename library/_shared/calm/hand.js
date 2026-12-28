// The hand of the restrained themes (Magazine, Notes, Report, Planner, Label, Cover, Signs): one set of drawings (text.js, overlays.js,
// d3.js, moments.js, three.js beside this file), and for each theme its own page, rows, plates, marks and way of moving.
//
// A theme's kit.js says what is its own and hands `make` to its pieces:
//
//   export const {make, brush} = hand({fallback, inks, faces, tools});
//   export const mount = make(number);          // a drawing: {defaults, beats, draw(k, p, t, life), options}
//
// A theme with several looks (Drive, Pocket, Spell, Winter) calls `hands` instead, with colours and tools for each look.
//
// Drawings never place a title, a picture or a row by themselves. They ask the hand, so each theme answers with a layout of its own:
//
//   k.page(t, {title, photo, share, need})  the ground, the title, the picture i in its place; answers {m, x, y, w, h, ax, a}: its marks and
//                                    the room that is left (ax and a: where a line of words starts and how it is set)
//   k.stage(t, {title, share})       the same with the speaker in the lower part, `win` their window
//   k.row(x, y, w, h, {n, head, sub, value, on, q})   one row of a list, q of it drawn
//   k.panel(x, y, w, h, {i, on})     a field of its own; k.on(colour) and k.inkOf(on) are the words on it
//   k.plate(t, {h, w, side}, draw)   what lies on the picture under the face: draw({x, y, w, h}) in the colours k.CK, k.CS and k.CQ
//   k.tag, k.tick, k.cross, k.rule, k.bar, k.col, k.ring, k.pic, k.hi, k.sign    small furniture
//   k.pen                            the accent for thin lines and numbers, dark enough for them
//   k.in(t, a, marks, i)             how things arrive
//
// Colours: G the ground, K words, S quiet words, Q the accent, B a second field, L a pale line or track, W the white of cards; CARD, CK, CS,
// CQ the same on a plate over the picture, CP its accent for thin signs and lines; hues the colours of the parts of a diagram, in turn; ON the
// words tried first on a field of colour; BIG the colour of a large word on the picture itself (white unless said).
import {sheet, contrast, blend, clamp, glide, mix, part, range, soft, PI} from '/library/_shared/sheet.js';

export * from '/library/_shared/sheet.js';
/** The column of the words. The apps lay their buttons along the right edge, so the words start close to the left one and the free room is
 *  on the right: they end at 296 of 360 (library/_shared/safe-zone.json). MID is the middle of the column, for what is set in its middle. */
export const X = 28, WIDE = 268, MID = X + WIDE / 2, TOP = 104, FOOT = 490;

const lum = c => contrast(c, '#000000') / 21;

/** What the drawings expect of a theme's colours, from the few it names. */
const filled = c => {
  const night = lum(c.G) < lum(c.K) && lum(c.G) < .2, W = c.W ?? (night ? blend(c.G, '#FFFFFF', .1) : '#FFFFFF');
  return {N: lum(c.K) < lum(c.G) ? c.K : c.G, N2: c.L, W, CARD: W, CK: c.K, CS: c.S, CQ: c.Q, CP: c.CQ ?? c.Q, hues: [c.Q, c.K, c.B, c.S], night, ...c};
};

export function hand({fallback, inks, faces, tools, brush}) { return hands({fallback, faces, brush, looks: {only: {inks, tools}}}); }

/** The hand of a theme with several looks: `looks` is {name: {inks, tools}}, the first one is worn unless the storyboard says another.
 *  A drawing's `draw` may be a table by look, {panel(k, p, t) {}, night(k, p, t) {}}, where a look has a picture of its own. */
export function hands({fallback, looks, faces, brush: how}) {
  const names = Object.keys(looks), of = look => looks[look] ?? looks[names[0]];
  const made = sheet({fallback, inks: (palette, worn) => filled(of(worn).inks(palette)), faces, brush: how, tools: k => { Object.assign(k, furniture(k), {wideOf: k.wide, sizedOf: k.sized, wrapOf: k.wrap}); return of(k.look).tools?.(k) ?? {}; }});
  return {brush: made.brush, piece: made, looks: names, make: ({defaults, beats, draw, options}) => made(defaults, Object.fromEntries(names.map(name => [name, {draw: typeof draw === 'function' ? draw : draw[name] ?? draw[names[0]], beats}])), options)};
}

/** Signs in one line each, on a field of 24 x 24 round its middle. */
const SIGNS = {check: 'M-9 1L-3 7L10 -7', cross: 'M-7 -7L7 7M7 -7L-7 7', plus: 'M0 -9V9M-9 0H9', arrow: 'M-10 0H10M2 -8L10 0L2 8', up: 'M0 10V-10M-8 -2L0 -10L8 -2', down: 'M0 -10V10M-8 2L0 10L8 2', heart: 'M0 9C-18 -2 -10 -13 0 -5C10 -13 18 -2 0 9Z', clock: 'M-10 0A10 10 0 1 0 10 0A10 10 0 1 0 -10 0M0 -6V0L4 3',
  pin: 'M0 11C-11 -1 -8 -11 0 -11S11 -1 0 11ZM-2.5 -3A2.5 2.5 0 1 0 2.5 -3A2.5 2.5 0 1 0 -2.5 -3', star: 'M0 -10L3 -3.4L10 -2.8L4.7 1.8L6.3 9L0 5.2L-6.3 9L-4.7 1.8L-10 -2.8L-3 -3.4Z', bell: 'M-9 6C-5 3 -7 -9 0 -9S5 3 9 6ZM-2.5 10H2.5', eye: 'M-11 0C-5 -8 5 -8 11 0C5 8 -5 8 -11 0ZM-3 0A3 3 0 1 0 3 0A3 3 0 1 0 -3 0', play: 'M-5 -8L9 0L-5 8Z', cart: 'M-11 -8H-8L-5 4H7L10 -4H-7M-4 9V9.1M6 9V9.1', lock: 'M-7 -1H7V9H-7ZM-4 -1V-5C-4 -11 4 -11 4 -5V-1',
  home: 'M-10 0L0 -10L10 0M-7 -2V9H7V-2', chat: 'M-10 -8H10V5H0L-5 10V5H-10Z', bolt: 'M2 -10L-6 2H0L-2 10L6 -2H0Z', save: 'M-6 -10H6V10L0 5L-6 10Z', alert: 'M0 -9V3M0 9V9.1', flag: 'M-6 10V-9H8L4 -4L8 1H-6', bag: 'M-8 -4H8L9 10H-9ZM-4 -4C-4 -11 4 -11 4 -4', leaf: 'M-8 8C-8 -4 0 -9 9 -9C9 2 3 8 -5 6M-9 10L1 -1'};

function furniture(k) {
  const {T, M, R, O, P, D, g, lines, wrap, photo, clip, me, G, K, S, Q, L} = k;
  const on = c => { const all = [...(k.ON ?? []), k.K, k.W, k.CK, k.CARD, k.G, '#111111', '#FFFFFF']; return all.find(x => contrast(c, x) >= 4) ?? all.reduce((m, x) => contrast(c, x) > contrast(c, m) ? x : m); };
  const line = (x, y, x2, y2, c = L, w = 1.4, q = 1) => D([[x, y], [x2, y2]], c, w, q);
  return {
    arc, on, line, inkOf: lit => lit ? on(Q) : K, quietOf: lit => lit ? on(Q) : k.S, size: 38, lead: 1.1, rad: 0, pen: Q, pad: 18, stroke: 2.4,
    head: (x, y, s, size, colour = k.K, o = {}) => lines(T, x, y, s, size, colour, {lead: k.lead, ...o}),
    text: (x, y, s, size, colour = k.K, o = {}) => lines(M, x, y, s, size, colour, {lead: 1.24, ...o}),
    /** How high a heading of this size stands. */
    tall: (s, size, room = WIDE, most = 2) => { const w = wrap(s, size, room, most); return w.rows.length * w.size * k.lead; },
    /** Marks laid out over the whole width, drawn a little smaller and to the left, clear of the apps' buttons on the right. */
    aside: marks => g({at: [0, 300], s: .885}, marks),
    in: (t, a, marks, i = 0) => { const q = soft(part(t, a, .6)); return q <= 0 ? '' : g({y: 16 * (1 - q), o: Math.min(1, q * 1.6)}, marks); },
    ground: () => R(0, 0, 360, 640, G),
    /** The place of a picture on a page: the lower part, to every edge. */
    pictureAt: share => [0, Math.round(640 * (1 - share)), 360, Math.round(640 * share)],
    title: (t, s, {size = k.size, y = TOP, room = WIDE} = {}) => k.in(t, .04, k.head(X, y + size * .78, s, size, K, {room})),
    page(t, {title = '', photo: i = null, share = .4, size = k.size} = {}) {
      const y0 = title ? TOP + k.tall(title, size) + 14 : TOP, [px, py, pw, ph] = i === null ? [0, 640, 0, 0] : k.pictureAt(share, y0), foot = i === null ? FOOT : Math.min(FOOT, py - 20);
      return {m: k.ground(t) + (i === null ? '' : k.shown(t, .05, i, px, py, pw, ph)) + (title ? k.title(t, title, {size}) : ''), x: X, y: y0, w: WIDE, h: foot - y0, ax: X, a: 'start'};
    },
    /** The speaker's window on a page: the lower part, to every edge, so that nothing stays empty under the words. */
    stageAt: share => [0, Math.round(640 * (1 - share)), 360, Math.round(640 * share)],
    /** A page with the speaker on it: the full shot goes into its window, the words come above. Answers like `page`; `win` is the window. */
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const win = k.stageAt(share), y0 = title ? TOP + k.tall(title, size) + 12 : TOP;
      return {m: k.ground(t) + k.window(...win, glide(part(t, 0, .6))) + (title ? k.title(Math.max(0, t - .3), title, {size}) : ''), x: X, y: y0, w: WIDE, h: win[1] - 18 - y0, ax: X, a: 'start', win};
    },
    /** A picture that opens from its foot. */
    shown: (t, a, i, x, y, w, h) => { const q = glide(part(t, a, .7)); return clip(x, y + h * (1 - q), w, h * q, photo(i, x, y, w, h, 1.08 - .08 * soft(part(t, a, 3)))); },
    pic: (i, x, y, w, h) => clip(x, y, w, h, photo(i, x, y, w, h), k.rad),
    panel: (x, y, w, h, {on: lit = false} = {}) => R(x, y, w, h, lit ? Q : k.W, k.rad),
    outline: (x, y, w, h, colour = L, sw = 1.6, r = k.rad) => k.mark(c => k.saved(c, () => { c.beginPath(); c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); c.strokeStyle = colour; c.lineWidth = sw; c.stroke(); })),
    rule: (x, y, w, q = 1, colour = L) => line(x, y, x + w * q, y, colour, 1.4),
    row(x, y, w, h, {n, head, sub, value, on: lit = false, q = 1}) {
      const left = n === undefined ? x : x + 40, base = y + h / 2 + (sub ? -2 : 9);
      return (n === undefined ? '' : T(x, base, n, 30, Q)) + T(left, base, head, 27, K, {fit: w - (left - x) - (value ? 96 : 0)}) + (sub ? M(left, base + 24, sub, 18, S, {fit: w - (left - x) - (value ? 96 : 0)}) : '') + (value ? T(x + w, base, value, 27, lit ? Q : K, {a: 'end', fit: 92}) : '') + k.rule(x, y + h, w, q);
    },
    /** A list set evenly in its room: draw(item, i, x, y, w, h) or a row. */
    rows(t, b, list, {a = .5, step = .55, most = 82, draw, times} = {}) { const n = list.length, h = Math.min(most, b.h / Math.max(1, n)); return list.map((it, i) => k.in(t, a + i * step, draw ? draw(it, i, b.x, b.y + i * h, b.w, h) : k.row(b.x, b.y + i * h, b.w, h, {...it, q: glide(part(t, a + i * step, .8))}), i)).join(''); },
    tag(x, y, s, size = 18, {f = Q, c, a = 'start', room = WIDE} = {}) { const z = k.sized(s, size, room - size * 1.2, k.small), w = k.wide(s, z, k.small) + size * 1.1, l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x; return R(l, y - size * 1.12, w, size * 1.62, f, k.rad) + M(l + w / 2, y, s, z, c ?? on(f), {a: 'middle', fit: w}); },
    sign: (name, x, y, s = 26, colour = K, w = k.stroke) => g({x, y, s: s / 24}, P(SIGNS[name] ?? SIGNS.check, null, {stroke: colour, sw: w * 24 / s})),
    tick: (x, y, s = 22, q = 1, colour = Math.min(contrast(k.Q, k.G), contrast(k.Q, k.CARD)) >= 1.9 ? k.Q : contrast(k.K, k.CARD) >= 3 ? k.K : k.CK) => D([[x - s * .42, y + s * .04], [x - s * .12, y + s * .32], [x + s * .45, y - s * .32]], colour, k.stroke + .4, q, {cap: 'round'}),
    cross: (x, y, s = 20, q = 1, colour = Q) => D([[x - s * .35, y - s * .35], [x + s * .35, y + s * .35]], colour, k.stroke + .4, clamp(q * 2), {cap: 'round'}) + D([[x + s * .35, y - s * .35], [x - s * .35, y + s * .35]], colour, k.stroke + .4, clamp(q * 2 - 1), {cap: 'round'}),
    strike: (x, y, w, q, colour = Q) => line(x, y, x + w, y, colour, 3, q),
    /** The mark under or behind the word that matters: x, y the foot of the word, w its width. */
    hi: (x, y, w, size, q = 1) => R(x, y + size * .18, w * q, 4, Q),
    bar: (x, y, w, h, q, {i = 0, on: lit = false} = {}) => R(x, y, w, h, L, k.rad / 2) + R(x, y, w * q, h, lit ? Q : k.hues[(i + 1) % k.hues.length], k.rad / 2),
    col: (x, foot, w, h, q, {on: lit = false} = {}) => R(x, foot - h * q, w, h * q, lit ? Q : k.B, k.rad / 2),
    ring: (x, y, r, q, {w = 20, i = 0} = {}) => O(x, y, r, null, {stroke: L, sw: w}) + (q > 0 ? P(arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: Q, sw: w, cap: 'butt'}) : ''),
    /** A slice of a full disc from share a to share b. */
    slice: (x, y, r, a, b, colour) => b <= a ? '' : P(`M${x} ${y}L${arc(x, y, r, a, Math.min(b, a + .9999)).slice(1)}Z`, colour),
    cardOf: (x, y, w, h) => R(x, y, w, h, k.CARD, k.rad),
    plate(t, {h = 92, w = WIDE, side = 'mid', a = .05, foot = FOOT - 4} = {}, draw) {
      const x = side === 'left' ? X : side === 'right' ? X + WIDE - w : MID - w / 2, y = foot - h, q = glide(part(t, a, .55));
      return q <= 0 ? '' : k.arrive(q, x, y, w, h, k.cardOf(x, y, w, h, t) + draw({x: x + k.pad, y, w: w - 2 * k.pad, h, t: t - a}));
    },
    arrive: (q, x, y, w, h, marks) => clip(0, y - 60 + (h + 60) * (1 - q), 360, (h + 60) * q + 60, g({y: 24 * (1 - q)}, marks)),
    /** The speaker in a window, on its way from the full picture. */
    window: (x, y, w, h, q = 1) => me(mix(0, x, q), mix(0, y, q), mix(360, w, q), mix(640, h, q), q, k.rad * q),
    /** The speaker without the room, on the way to standing lower: their head begins at y, and head and shoulders fit under it. `chin` is
     *  how low the face may reach, where a button lies under it. */
stood(y, q = 1, chin = 500) { const [dy, s] = k.stoodAt(y, q, chin); return k.person(0, dy, s); },
    /** Where that is: how far down and how large, for an edge or a shadow of the same shape. */
    stoodAt(y, q = 1, chin = 500) { const f = k.film.face ?? {y: .27, h: .26}, head = Math.max(0, k.headTop), s = Math.min(1, (640 - y) / (1216 * f.h), (chin - y) / Math.max(1, 640 * (f.y + f.h) - head)), top = 640 - (640 - head) * s; return [Math.max(0, y - top) * q, mix(1, s, q)]; },
    leave: (left, q) => left < .5 ? q * glide(clamp((left - .04) / .42)) : q,
  };
}

/** An arc of a circle from share a to share b of the round, from the top, clockwise. */
export function arc(x, y, r, a, b) { const at = q => [x + r * Math.sin(q * 2 * PI), y - r * Math.cos(q * 2 * PI)], [p, e] = [at(a), at(b)]; return `M${p[0].toFixed(2)} ${p[1].toFixed(2)}A${r} ${r} 0 ${b - a > .5 ? 1 : 0} 1 ${e[0].toFixed(2)} ${e[1].toFixed(2)}`; }
