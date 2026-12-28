// Now against before, as two sides of a game. A full screen.
// Props: names (two: now, before), values (two, short: "20 min", "3 hours"). times: when each side is said.
import {piece} from '../../kit.js';

export const meta = {duration: 3.8, live: true, says: true};
export const defaults = {names: ['Now', 'Before'], values: ['20 min', '3 hours']};

export const mount = piece(defaults, {
  platformer: {
    draw(k, {names, values}, t) {
      const {sky, ground, R, N, N2, S3, W, Y, Q, X, T, M, block, range, coin, hop, slide, drop, clip, part} = k, u = part(t, 0, .3), run = (t * 90) % 420 - 30;
      return clip(0, 0, 360, 320, sky(t) + ground(268, -t * 40)) + slide(t, .3, 0, -40, X(28, 122, names[0], 18, W, {e: 4})) + hop(t, .4, X(28, 186, values[0], 42, Y, {fit: 304})) + range(4).map(i => { const x = 70 + i * 74; return hop(t, .8 + i * .1, coin(x, 234 - (Math.abs(run - x) < 26 ? 12 : 0), 2.8, t + i * .1)); }).join('')
        + R(0, 330, 360, 310, N) + range(9).map(i => range(2).map(j => block(i * 40 + 2, 332 + j * 40, 36, 32, N2, 3)).join('')).join('') + slide(t, 1.4, 0, 30, T(28, 444, names[1], 17, S3)) + drop(t, 1.55, T(28, 490, values[1], 34, Q, {fit: 290}), {far: 160}) + range(9).map(i => block(i * 40 + 2, 560, 36, 90, N2, 3)).join('') + (u < 1 ? R(0, 0, 360, 640, N, 0, 1 - u) : '');
    },
    beats: [.4, 1.5],
  },
  quest: {
    draw(k, {names, values}, t) {
      const {field, tree, win, T, M, L, N, N2, Y, W, Q, px, pop, slide, blink, C} = k, first = t < 2.1 && t > 1.5 ? 1 : 0, y = first ? 382 : 236;
      return field(t) + tree(48, 110, 6) + tree(314, 126, 6) + tree(40, 560, 6) + tree(316, 572, 6)
        + slide(t, .2, -340, 0, win(28, 174, 304, 118, N2, t > 2.1 ? Y : L) + M(90, 212, names[0], 27, Y) + T(90, 264, values[0], 60, W, {fit: 226})) + slide(t, 1.2, 340, 0, win(28, 322, 304, 118, k.blend(N, C.S, .06), t > 2.1 ? Q : L) + M(90, 360, names[1], 27, Q) + T(90, 412, values[1], 60, t > 2.1 ? Q : W, {fit: 226}))
        + (t > .7 ? px(['x...', 'xx..', 'xxx.', 'xxxx', 'xxx.', 'xx..', 'x...'], 50 + (blink(t) ? 4 : 0), y - 17, 5, {x: Y}) : '') + (t > 2.1 && t < 2.6 && blink(t, 6) ? win(28, 174, 304, 118, Y, L) + M(90, 212, names[0], 27, N) + T(90, 264, values[0], 60, N, {fit: 226}) : '');
    },
    beats: [.4, 1.4],
  },
  arcade: {
    draw(k, {names, values}, t) {
      const {R, S2, H, N, W, Y, L2, F, bar, T, M, stack, scan, ease, slide, pop, shake, g, part, flash} = k, q = ease(t, 0, .35), hit = part(t, 1.9, .6), left = 12 - 8 * k.soft(hit);
      return g({x: -360 * (1 - q)}, R(0, 0, 380, 330, S2)) + g({x: 360 * (1 - q)}, R(-20, 310, 380, 330, H)) + g({y: shake(t, .35, 5)}, F([[-10, 346], [370, 262], [370, 292], [-10, 376]], N)
        + slide(t, .35, -200, 0, bar(32, 104, 296, 18, 12, 12 * part(t, .4, .5), Y) + T(28, 158, names[0].toUpperCase(), 17, W)) + slide(t, .5, -340, 0, stack(180, 214, values[0].toUpperCase(), 40, [N, Y, W], 5, {a: 'middle', fit: 304}))
        + g({x: shake(t, 1.9, 9)}, slide(t, 1.1, 200, 0, T(332, 412, names[1].toUpperCase(), 17, N, {a: 'end', fit: 200})) + slide(t, 1.2, 340, 0, stack(180, 458, values[1].toUpperCase(), 36, [N, L2, W], 4, {a: 'middle', fit: 304}) + bar(32, 510, 296, 16, 12, left, k.L)))
        + pop(t, .8, 180, 320, R(126, 284, 108, 70, N) + T(181, 336, 'VS', 40, Y, {a: 'middle'}))) + scan() + flash(t, .8, .6) + (t > 1.9 ? flash(t, 1.9, .5) : '');
    },
    beats: [.5, 1.2],
  },
  mobile: {
    draw(k, {names, values}, t) {
      const {rays, S, S2, S3, blend, button, O, P, T, M, X, N, W, Y, Y2, Q, gold, g, land, part, slide, pop, icon, ease} = k, warm = k.H, grey = blend(Q, W, .25), dim = blend(Q, N, .35), a = land(part(t, .3, .5)), b = land(part(t, 1.2, .5)), win = ease(t, 2, .4);
      const card = (x, y, w, h, c, ring, sign, name, value, ink) => button(x, y, w, h, c) + O(x + w / 2, y + 74, 42, k.shaded(ring)) + O(x + w / 2, y + 70, 41, ring) + icon(sign, x + w / 2, y + 70, 48, W) + T(x + w / 2, y + 172, value, 40, ink, {a: 'middle', fit: w - 22}) + M(x + w / 2, y + 208, name, 23, ink, {a: 'middle', fit: w - 22});
      return rays(180, 300, S2, blend(S2, S, .32), t) + (b > 0 ? g({at: [254, 330], turn: 5 + 40 * (1 - b), y: 420 * (1 - b) + 14 * win, s: 1 - .1 * win}, card(192, 206, 138, 244, grey, dim, 'clock', names[1], values[1], W)) : '') + (a > 0 ? g({at: [110, 320], turn: -5 - 40 * (1 - a), y: 420 * (1 - a) - 6 * win, s: 1 + .07 * win}, card(26, 178, 158, 262, Y, warm, 'bolt', names[0], values[0], N)) : '')
        + pop(t, 2.05, 44, 186, gold(44, 182, 28)) + k.confetti(t, 2.05, 110, 200, 22) + (t > 2 ? pop(t, 2.1, 110, 132, k.finger(150, 452, .9)) : '');
    },
    beats: [.5, 1.4],
  },
  world: {
    draw(k, {names, values}, t) {
      const {R, S2, N, N2, F, T, M, Y, S3, W, Q, slide, ease, part, sprite, icon} = k, q = ease(t, 0, .4), line = 290;
      const gauge = (y, sign, v, a, c, back) => slide(t, a, -30, 0, icon(sign, 40, y + 6, 24, c) + R(64, y, 268, 12, back) + R(64, y, 268 * v * k.soft(part(t, a + .1, .7)), 12, c));
      return R(0, 0, 360, 640, N) + F([[0, 0], [360, 0], [360, (line + 10) * q], [0, (line + 50) * q]], S2) + slide(t, .3, -60, 0, M(28, 128, names[0].toUpperCase(), 20, Y)) + slide(t, .35, -300, 0, T(28, 206, values[0].toUpperCase(), 92, W, {fit: 304})) + gauge(232, 'bolt', .94, .6, Y, N) + gauge(264, 'heart', .9, .75, Y, N)
        + slide(t, 1.2, 60, 0, M(28, 374, names[1].toUpperCase(), 20, S3)) + slide(t, 1.25, 300, 0, T(28, 440, values[1].toUpperCase(), 76, Q, {fit: 304})) + gauge(462, 'bolt', .2, 1.5, Q, N2) + gauge(490, 'heart', .3, 1.65, Q, N2);
    },
    beats: [.45, 1.35],
  },
}, {exact: ['names', 'values']});
