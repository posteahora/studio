// What people do wrong, and what works instead. A full screen.
// Props: wrong, right (two to five words each). times: when each is said.
import {piece} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {wrong: 'Hello, today I will tell you', right: 'You lose clients here'};
const ARROW = ['x...', 'xx..', 'xxx.', 'xxxx', 'xxx.', 'xx..', 'x...'];

export const mount = piece(defaults, {
  platformer: {
    draw(k, {wrong, right}, t) {
      const {sky, ground, lines, X, M, W, N, Q, Y, G, block, sprite, hop, drop, g, shake, part, blend, coin, R, S3, wrap, T, small} = k, off = part(t, 1.75, .5), q = part(t, 1.45, .3);
      const card = (y, s, f, sign, ink) => { const w = wrap(s, 18, 220, 2, small), h = 40 + w.rows.length * w.size * 1.6; return block(28, y, 304, h, f) + block(40, y + h / 2 - 19, 38, 38, sign === 'cross' ? Q : G, 3) + sprite(`i-${sign}`, 59, y + h / 2, 2.4, {o: W}) + lines(M, 94, y + h / 2 + 7 - (w.rows.length - 1) * w.size * .75, s, 18, ink, {room: 220}); };
      return sky(t) + ground(568) + hop(t, .2, g({y: 640 * off * off, turn: 14 * off, at: [180, 200], x: shake(t, 1.45, 7)}, card(156, wrong, S3, 'cross', N))) + drop(t, 2, card(300, right, Y, 'check', N)) + [70, 180, 290].map((x, i) => hop(t, 2.4 + i * .08, coin(x, 520, 3, t + i * .1), {far: 40})).join('');
    }, beats: [.4, 2],
  },
  quest: {
    draw(k, {wrong, right}, t) {
      const {field, tree, win, lines, T, M, L, N, N2, Q, Y, W, px, slide, blink, sprite, R, part, wrap, small} = k, second = t > 1.8, cross = part(t, 1.3, .3), a = wrap(wrong, 44, 244, 2, small);
      return field(t) + tree(42, 560, 6) + tree(318, 566, 6) + slide(t, .1, -340, 0, win(24, 120, 312, 142, N2, second ? Q : L) + lines(M, 70, 184, wrong, 42, second ? Q : W, {room: 244, lead: .95, q: (t - .3) * 2}) + (cross > 0 ? a.rows.map((r, i) => R(68, 170 + i * 40, (k.wide(r, a.size, small) + 6) * cross, 5, k.H)).join('') : '')) + (second ? slide(t, 1.8, 340, 0, win(24, 290, 312, 142, N2, Y) + lines(M, 70, 354, right, 42, Y, {room: 244, lead: .95, q: (t - 2) * 2})) + sprite('gem', 306, 290, 3.4) : '') + (t > .4 ? px(ARROW, 44 + (blink(t) ? 3 : 0), second ? 332 : 162, 4, {x: Y}) : '');
    }, beats: [.4, 1.9],
  },
  arcade: {
    draw(k, {wrong, right}, t) {
      const {night, scan, lines, T, M, W, N, N2, Y, S, H, Q, R, flash, shake, g, blink, part, slide, sprite} = k, hit = t > 1.35, fall = part(t, 1.35, .4);
      return night(t) + g({x: shake(t, 1.35, 9)}, slide(t, .1, -340, 0, R(24, 120, 312, 128, hit ? N2 : k.N3) + sprite('i-cross', 56, 184, 3, {o: hit ? Q : H}) + lines(M, 86, 178, wrong.toUpperCase(), 20, hit ? Q : W, {room: 238})) + (hit ? range16(k, fall) : '')) + (t > 1.7 ? slide(t, 1.75, 340, 0, R(24, 288, 312, 146, Y) + R(30, 294, 300, 134, N) + sprite('i-check', 56, 360, 3, {o: Y}) + lines(T, 86, 352, right.toUpperCase(), 23, Y, {room: 234})) + (t > 2.6 && blink(t) ? k.stack(180, 494, 'OK!', 26, [S, W], 4, {a: 'middle'}) : '') : '') + scan() + flash(t, 1.35, .5);
    }, beats: [.4, 1.9],
  },
  mobile: {
    draw(k, {wrong, right}, t) {
      const {rays, S, S2, blend, R, N, W, H, G, Q, lines, T, orb, icon, pop, slide, g, part, confetti, gold, shake} = k, off = k.ease(t, 1.5, .35);
      const card = (y, s, f, c, sign, ink) => R(27, y - 5, 306, 142, N, 30) + R(32, y, 296, 132, k.shaded(f), 25) + R(32, y, 296, 122, f, 25) + orb(70, y + 60, 25, c) + icon(sign, 70, y + 60, 32, W) + lines(T, 110, y + 62, s, 34, ink, {room: 200});
      return rays(180, 330, S2, blend(S2, S, .32), t) + pop(t, .1, 180, 190, g({at: [180, 190], turn: -4 * off, s: 1 - .1 * off, x: shake(t, 1.2, 6)}, card(126, wrong, off > .5 ? blend(Q, W, .35) : W, H, 'cross', N))) + confetti(t, 1.95, 180, 350, 28) + pop(t, 1.8, 180, 380, card(312, right, W, G, 'check', N)) + pop(t, 2.15, 314, 312, gold(314, 312, 24));
    }, beats: [.4, 1.9],
  },
  world: {
    draw(k, {wrong, right}, t) {
      const {streets, g, R, N, N2, Y, W, Q, on, F, lines, T, slide, icon, ease, part, wrap, wide} = k, q = ease(t, 1.6, .45), w = wrap(wrong, 58, 304), cross = part(t, 1.1, .35);
      return R(0, 0, 360, 640, N) + g({at: [180, 160], s: 1.1, turn: 5}, streets({water: false})) + R(0, 0, 360, 640, N, 0, .6) + slide(t, .15, -80, 0, icon('cross', 42, 128, 28, k.H) + lines(T, 28, 206, wrong, 58, cross > 0 ? Q : W, {lead: .98}) + w.rows.map((r, i) => R(28, 206 + i * w.size * .98 - w.size * .32, wide(r, w.size) * part(cross, i / w.rows.length, 1 / w.rows.length), 5, k.H)).join(''))
        + F([[0, 650], [0, 650 - 340 * q], [360, 650 - 372 * q], [360, 650]], Y) + slide(t, 1.85, -80, 0, icon('check', 44, 356, 32, on(Y)) + lines(T, 28, 434, right, 66, on(Y), {lead: .96}));
    }, beats: [.4, 1.9],
  },
});
/** The beaten line loses its squares. */
function range16(k, q) { return q >= 1 ? '' : k.range(16).map(i => k.R(40 + i * 18, 184 + 160 * q * q * (1 + k.hash(i)), 8, 8, k.H, 0, 1 - q)).join(''); }
