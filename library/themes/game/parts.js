// The furniture of the five looks: a plate for words, a sign, a gauge, a reward, a column, the ground of a full screen and the way
// things come in. A drawing made of them is one drawing for the whole theme, and each look builds it in its own way:
//
//   export const mount = shared(defaults, {draw, beats}, options);        the tools of kit.js and those below, in k
import {piece} from './kit.js';

export const LOOKS = ['platformer', 'quest', 'arcade', 'mobile', 'world'];
export const shared = (defaults, drawing, options = {}) => piece(defaults, Object.fromEntries(LOOKS.map(look => [look, drawing[look] ?? drawing])), {...options, more: partsOf});



export function partsOf(k) {
  const {look, N, N2, N3, Q, S, S2, S3, Y, Y2, G, G2, G3, H, L, L2, B, W, on, R, F, D, O, P, T, M, X, block, win, orb, gold, icon, coin, sprite, pin, clip, slide, hop, pop, ease, part, soft, range, blend, shaded, lit, bar, pill, small, big, wide, wrap, lines, g} = k;
  const is = (platformer, quest, arcade, mobile, world) => ({platformer, quest, arcade, mobile, world})[look];
  /** The colours of words on a plate: ink, quieter ink, and the one that calls. */
  const ink = {ink: is(N, W, W, N, W), dim: is(blend(N, W, .38), Q, Q, blend(N, W, .42), Q), hot: is(k.contrast(blend(H, N, .2), W) > 3 ? blend(H, N, .2) : N, Y, Y, shaded(S), Y), plate: is(W, N2, N, W, N)};
  /** How much air a plate keeps between its edge and what stands on it. */
  const pad = is(16, 20, 16, 18, 20);
  /** A plate for words. `f` is its colour when it calls for attention. */
  const plate = (x, y, w, h, f = ink.plate) => w < 12 || h < 12 ? '' : is(
    () => block(x, y, w, h, f),
    () => win(x, y, w, h, f, f === ink.plate ? L : W),
    () => R(x - 4, y, w + 8, h, f === N ? S : f) + R(x, y - 4, w, h + 8, f === N ? S : f) + R(x, y, w, h, f),
    () => R(x - 5, y - 5, w + 10, h + 16, N, 22) + R(x, y, w, h + 6, shaded(f), 18) + R(x, y, w, h, f, 18),
    () => F([[x, y], [x + w, y], [x + w, y + h - 12], [x + w - 12, y + h], [x, y + h]], f, {o: f === N ? .93 : 1}) + R(x, y, 6, h, f === Y ? N : Y),
  )();
  /** A sign on its own ground, r from the middle to the edge. */
  const badge = (x, y, r, sign, colour = is(Y, S, S, H, Y)) => is(
    () => block(x - r, y - r, 2 * r, 2 * r, colour, 3), () => block(x - r, y - r, 2 * r, 2 * r, colour, 3), () => R(x - r, y - r, 2 * r, 2 * r, colour),
    () => orb(x, y, r, colour), () => F([[x, y - r * 1.25], [x + r * 1.25, y], [x, y + r * 1.25], [x - r * 1.25, y]], N, {stroke: N, sw: 6}) + F([[x, y - r * 1.25], [x + r * 1.25, y], [x, y + r * 1.25], [x - r * 1.25, y]], colour),
  )() + (sign === undefined || sign === '' ? '' : typeof sign === 'number' ? T(x + (k.pixels ? r * .05 : 0), y + r * is(.45, .62, .45, .48, .42), sign, r * is(.95, 1.8, .95, 1.35, 1.3), look === 'mobile' ? W : on(colour), {a: 'middle', fit: r * 1.9, ...(look === 'mobile' ? {stroke: N, sw: 3} : {})}) : icon(sign, x, y, r * is(1.3, 1.3, 1.3, 1.25, 1.25), look === 'mobile' ? W : on(colour)));
  /** A gauge filled to v (0 to 1); in the pixel looks it is made of n cells. */
  const gauge = (x, y, w, v, {h = 18, n = 10, colour = Y, back = look === 'mobile' ? undefined : N} = {}) => is(
    () => bar(x + 4, y, w - 8, h, n, n * v, colour, W) + R(x, y - 8, w, 4, N) + R(x, y + h + 4, w, 4, N), () => bar(x + 4, y, w - 8, h, n, n * v, colour, L), () => bar(x + 4, y, w - 8, h, n, n * v, colour, W),
    () => pill(x, y - 4, w, v, colour, h + 8), () => R(x, y + 2, w, h - 4, back ?? N3) + R(x + 2, y + 4, Math.max(0, w - 4) * v, h - 8, colour),
  )();
  /** What a look gives for a good move: a coin, a gem, a star, a mark. */
  const prize = (x, y, s = 1, t = 0, i = 0) => is(() => coin(x, y, 3 * s, t + i * .13), () => sprite('gem', x, y - (k.blink(t + i * .2, 1.4) ? 2 : 0), 3 * s), () => coin(x, y, 3 * s, t + i * .13), () => gold(x, y, 17 * s, Y, 4), () => pin(x, y + 17 * s, .85 * s))();
  /** How a thing comes in at second a. */
  const enter = (t, a, marks, {x = 180, y = 430, far = 1} = {}) => is(() => hop(t, a, marks, {far: 70 * far}), () => slide(t, a, 0, 60 * far, marks, .34), () => slide(t, a, -360 * far, 0, marks, .3), () => pop(t, a, x, y, marks, .42), () => slide(t, a, -70 * far, 0, marks, .36))();
  /** The ground of a full screen. */
  const scene = (t, {calm = false} = {}) => is(
    () => k.sky(t) + (calm ? '' : k.hill(320, 600, 220)) + k.ground(568), () => calm ? k.parchment() : k.field(t) + k.tree(40, 566, 6) + k.tree(322, 576, 6), () => k.night(t),
    () => k.rays(180, 300, S2, blend(S2, S, .3), t), () => g({at: [180, 320], s: 1.2, turn: 5}, k.streets({water: false})) + R(0, 0, 360, 640, N, 0, .66),
  )();
  const over = () => look === 'arcade' ? k.scan() : '';
  /** The heading of a full screen; one or two rows from y 128. `low` is where its last row ends. */
  const HEAD = is(26, 46, 25, 40, 52), LEAD = is(1.5, 1, 1.5, 1.04, .98), caps = s => look === 'arcade' ? String(s).toUpperCase() : String(s);
  const headRows = s => wrap(caps(s), HEAD, 304, 2), low = s => { const w = headRows(s); return 130 + (w.rows.length - 1) * w.size * LEAD; };
  const heading = (t, s, a = .05) => slide(t, a, look === 'world' ? -80 : 0, look === 'world' ? 0 : -40, is(() => lines(X, 28, 130, s, HEAD, W), () => lines(X, 28, 130, s, HEAD, W, {e: 5}), () => lines(T, 180, 130, caps(s), HEAD, Y, {a: 'middle'}), () => lines(X, 28, 130, s, HEAD, W), () => lines(T, 28, 130, s, HEAD, W))());
  /** A column that grows from its foot: `h` high, q of it. */
  const column = (x, foot, w, h, q, colour = Y) => { const hh = h * q; if (hh < 2) return ''; return is(
    () => { const u = w, n = Math.max(1, Math.round(h / u)), each = h / n; return range(n).map(i => { const z = Math.min(1, q * n - i); return z <= 0 ? '' : block(x, foot - (i + 1) * each - 40 * (1 - z), w, each - 6, i === n - 1 ? colour : S3, 3); }).join(''); },
    () => R(x - 4, foot - hh - 4, w + 8, hh + 8, N) + R(x, foot - hh, w, hh, colour) + R(x, foot - hh, 6, hh, lit(colour)) + R(x, foot - hh, w, 5, lit(colour)) + R(x + w - 6, foot - hh, 6, hh, shaded(colour)),
    () => range(Math.ceil(h / 13)).map(i => (i + 1) * 13 <= hh + 6 ? R(x, foot - (i + 1) * 13 + 4, w, 9, i * 13 > h * .8 ? k.H : colour) : '').join(''),
    () => R(x - 5, foot - hh - 5, w + 10, hh + 14, N, 14) + R(x, foot - hh, w, hh + 4, shaded(colour), 10) + R(x, foot - hh, w, hh, colour, 10) + R(x + w * .18, foot - hh + 7, w * .22, Math.max(0, hh - 18), lit(colour), 5, .8),
    () => R(x + w * .12, foot - hh, w * .76, hh, colour) + F([[x + w / 2, foot - hh - w * .46], [x + w * .96, foot - hh], [x + w / 2, foot - hh + w * .46], [x + w * .04, foot - hh]], colour, {stroke: N, sw: 4, under: true}),
  )(); };
  /** Words in the small face with an edge, for the picture and the sky. */
  const note = (x, y, s, size, colour = W, o = {}) => X(x, y, s, size * is(.72, 1.3, .72, 1, .98), colour, {face: small, e: 4, ...o});
  /** The size of a figure and of small words, as large as they look in the mobile game. */
  const fs = n => n * is(.74, 1.42, .74, 1, 1.18), ss = n => n * is(.76, 1.4, .76, 1, 1.02);
  /** From the middle of a row down to the foot of its letters. */
  const mid = z => z * is(.5, .3, .5, .36, .35);
  /** Room for `s` on a plate: how wide a plate must be for it. */
  const roomOf = (s, size, face = big) => wide(s, size, face) + 2 * pad;
  /** From a full picture (q 0) to the rectangle x, y, w, h (q 1). */
  const room = ([x, y, w, h], q) => [k.mix(0, x, q), k.mix(0, y, q), k.mix(360, w, q), k.mix(640, h, q)];
  /** 0 to 1 from second a on, and back to 0 at the end of the piece. */
  const stay = (t, a, d, left = Infinity) => ease(t, a, d) * (left < .5 ? k.glide(k.clamp((left - .04) / .42)) : 1);
  /** Fades everything out just before the picture comes back. */
  const bye = (left, marks) => left < .62 ? g({o: k.clamp((left - .44) / .18)}, marks) : marks;
  /** The frame of a window on the screen. `inner` draws what is in it: the speaker, when it is left out. */
  const frame = (x, y, w, h, q = 1, inner) => (q <= .001 ? '' : g({o: Math.min(1, q * 4)}, is(
    () => R(x - 10, y - 10, w + 20, h + 26, N) + R(x - 6, y - 6, w + 12, h + 12, Y) + R(x - 6, y - 6, w + 12, 4, Y2) + R(x - 6, y + h + 6, w + 12, 6, shaded(Y)) + R(x - 3, y - 3, w + 6, h + 6, N),
    () => R(x - 11, y - 11, w + 22, h + 22, N) + R(x - 7, y - 7, w + 14, h + 14, L) + R(x - 3, y - 3, w + 6, h + 6, N),
    () => R(x - 6, y - 2, w + 12, h + 4, S) + R(x - 2, y - 6, w + 4, h + 12, S) + R(x - 2, y - 2, w + 4, h + 4, N),
    () => R(x - 11, y - 11, w + 22, h + 30, N, 28) + R(x - 6, y - 6, w + 12, h + 18, L2, 24) + R(x - 6, y - 6, w + 12, h + 12, W, 24),
    () => R(x - 5, y - 5, w + 10, h + 10, N, 0, .95) + R(x - 5, y - 5, 5, h + 10, Y) + R(x + w * .72, y - 9, w * .28 + 5, 4, Y),
  )())) + (inner ? inner(x, y, w, h) : k.me(x, y, w, h, q, is(0, 0, 0, 18, 0) * q));
  /** One of the pictures in a small frame of the look. */
  const shown = (i, x, y, w, h, z = 1) => { const e = is(6, 9, 5, 6, 5); return plate(x, y, w, h) + clip(x + e, y + e, w - 2 * e, h - 2 * e, k.photo(i, x + e, y + e, w - 2 * e, h - 2 * e, z), is(0, 0, 0, 13, 0)); };
  /** Words on a plate as wide as they need, with their middle at x; y is the top. */
  const said = (x, y, s, size, {f, h = is(50, 48, 50, 52, 50), room: most = 312, c, face = big} = {}) => { const text = caps(s), z = Math.min(size, size * (most - 2 * pad) / Math.max(1, wide(text, size, face))), w = wide(text, z, face) + 2 * pad; return plate(x - w / 2, y, w, h, f) + T(x + (k.pixels ? z * .04 : 0), y + h / 2 + z * is(.5, .3, .5, .36, .35), text, z, c ?? (f ? on(f) : ink.ink), {a: 'middle', face}); };
  return {room, stay, bye, frame, shown, said, is, ink, pad, plate, badge, gauge, prize, enter, scene, over, heading, low, caps, column, note, fs, ss, roomOf, mid};
}
