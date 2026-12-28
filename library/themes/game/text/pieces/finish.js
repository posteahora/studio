// The end of the way: what is done now, and one thing to do next. A full screen.
// Props: title (two or three words), label (what was finished), button (one or two words). times: title, label, button.
import {piece} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {title: 'It is ready', label: 'Your first reel', button: 'Save this'};

export const mount = piece(defaults, {
  platformer: {
    draw(k, {title, label, button}, t) {
      const {sky, hill, ground, R, F, N, W, Y, H, B, S3, lines, X, word, coin, hop, drop, slide, pop, ease, range, confetti, block, sprite} = k, up = ease(t, .35, .8), y = 520 - 236 * up;
      return sky(t) + hill(70, 600, 220) + R(292, 236, 12, 334, N) + R(295, 239, 6, 331, S3) + sprite('star', 298, 226, 3) + F([[292, y], [212, y + 24], [292, y + 48]], N, {stroke: N, sw: 9}) + F([[292, y], [212, y + 24], [292, y + 48]], H) + sprite('i-check', 268, y + 24, 2, {o: W}) + ground(568) + block(272, 540, 52, 28, B)
        + hop(t, .2, lines(X, 28, 134, title, 36, W, {room: 300})) + slide(t, 1, 0, 24, lines(X, 28, 236, label, 17, Y, {room: 170, most: 3, e: 4})) + drop(t, 1.5, word(28, 372, button, 19, {w: 208, h: 56})) + range(5).map(i => pop(t, 1.9 + i * .07, 44 + i * 42, 336, coin(44 + i * 42, 336 - (Math.sin(t * 5 + i) > .5 ? 6 : 0), 2.6, t + i * .1))).join('') + confetti(t, 1.15, 298, 230, 24);
    },
    beats: [.3, 1, 1.6],
  },
  quest: {
    draw(k, {title, label, button}, t) {
      const {rays, N, N2, Y, W, L, S3, sprite, land, part, win, lines, T, M, slide, blink, confetti, g, px, pop, star} = k, q = land(part(t, .1, .5));
      return rays(180, 210, N, N2, t) + (q > 0 ? g({at: [180, 210], s: q}, sprite('medal', 180, 206, 11)) : '') + [[72, 160], [288, 160]].map(([x, y], i) => pop(t, .5 + i * .12, x, y, star(x, y, 4))).join('')
        + slide(t, .5, 0, 50, win(28, 316, 304, 156) + lines(T, 180, 362, title, 46, Y, {a: 'middle', room: 260, most: 1}) + lines(M, 180, 396, label, 29, W, {a: 'middle', room: 260, most: 1, q: (t - .9) * 1.6})) + (t > 1.6 ? M(188, 446, button, 32, L, {a: 'middle', fit: 220}) + px(['x...', 'xx..', 'xxx.', 'xxxx', 'xxx.', 'xx..', 'x...'], 180 - k.wide(button, 32, k.small) / 2 - 22 + (blink(t) ? 4 : 0), 424, 3.6, {x: Y}) : '') + confetti(t, .35, 180, 210, 30);
    },
    beats: [.3, .9, 1.6],
  },
  arcade: {
    draw(k, {title, label, button}, t) {
      const {night, scan, stack, wrap, lines, M, Y, H, S, N, W, sprite, pop, slide, range, part, R, blink, hash, word, shake, g} = k, w = wrap(title.toUpperCase(), 44, 300);
      const burst = (a, x, y, c) => { const q = part(t, a, .8); return q <= 0 || q >= 1 ? '' : range(14).map(i => { const r = 74 * k.soft(q), z = i * Math.PI / 7; return R(x + Math.cos(z) * r - 3, y + Math.sin(z) * r - 3, 6, 6, c, 0, 1 - q); }).join(''); };
      return night(t) + burst(.5, 80, 170, S) + burst(.8, 286, 150, Y) + burst(1.2, 180, 120, H) + burst(2.1, 90, 200, H) + burst(2.4, 270, 190, S) + pop(t, .3, 180, 178, sprite('cup', 180, 178 + (blink(t, 1.5) ? 4 : 0), 8)) + g({y: shake(t, .75, 6)}, w.rows.map((r, i) => slide(t, .5 + i * .14, i % 2 ? 360 : -360, 0, stack(180, 312 + i * w.size * 1.6, r, w.size, [H, Y, W], 5, {a: 'middle', fit: 304}))).join(''))
        + (t > 1 ? lines(M, 180, 336 + w.rows.length * w.size * 1.5, label, 17, S, {a: 'middle', q: (t - 1) * 2, most: 1}) : '') + (t > 1.6 && (blink(t, 1.3) || t < 2) ? word(60, 442, button.toUpperCase(), 18, {w: 240, h: 48}) : '') + scan();
    },
    beats: [.5, 1, 1.6],
  },
  mobile: {
    draw(k, {title, label, button}, t) {
      const {rays, S2, S, blend, R, N, L, W, Y, G, ribbon, gold, pop, slide, M, T, lines, button: press, confetti, land, part, g, finger, ease} = k, q = land(part(t, .1, .45)), down = Math.max(0, 1 - Math.abs(t - 2.5) / .14);
      return rays(180, 300, S2, blend(S2, S, .32), t) + (q > 0 ? g({at: [180, 330], s: q}, R(42, 206, 276, 260, N, 30) + R(48, 212, 264, 248, L, 25) + R(48, 432, 264, 28, k.L2, 25)) : '') + slide(t, .3, 0, -80, ribbon(58, 184, 244, 56, k.S, title, 34)) + [[106, 296, 32], [180, 284, 42], [254, 296, 32]].map(([x, y, r], i) => pop(t, .55 + i * .16, x, y, gold(x, y, r))).join('')
        + slide(t, 1.05, 0, 20, lines(T, 180, 366, label, 30, N, {a: 'middle', room: 236, most: 1})) + pop(t, 1.5, 180, 414, press(78, 386, 204, 58, G, {down}) + T(180, 425 + 6 * down, button, 29, W, {a: 'middle', fit: 180, stroke: N, sw: 4})) + (t > 1.9 ? slide(t, 1.9, 60, 90, finger(238, 408 + 8 * down, .9)) : '') + confetti(t, .9, 180, 260, 32);
    },
    beats: [.3, 1, 1.5],
  },
  world: {
    draw(k, {title, label, button}, t) {
      const {streets, g, N, R, lines, T, M, Y, W, S3, S, band, ease, slide, part, icon, O, pop, D, wide, sized} = k, w = k.wrap(title.toUpperCase(), 96, 304), h = 72 + w.rows.length * w.size * .92, z = sized(button, 27, 230), full = wide(button, z) + 66;
      return g({at: [180, 320], s: 1.2 - .05 * part(t, 0, 4), turn: 7}, streets({water: false})) + R(0, 0, 360, 640, N, 0, .5) + band(180, h, ease(t, .15, .4), slide(t, .35, 0, 60, lines(T, 180, 194 + w.size * .8, title.toUpperCase(), 96, Y, {a: 'middle', lead: .92})) + slide(t, .8, 0, 24, M(180, 180 + h - 24, label, 24, W, {a: 'middle', fit: 304})))
        + slide(t, 1.4, 0, 30, O(180 - full / 2 + 22, 202 + h + 40, 22, N) + O(180 - full / 2 + 22, 202 + h + 40, 20, null, {stroke: W, sw: 3}) + O(180 - full / 2 + 22, 242 + h, 20, null, {stroke: Y, sw: 5, q: part(t, 1.8, 1.2), long: 126}) + icon('check', 180 - full / 2 + 22, 242 + h, 22, W) + T(180 - full / 2 + 60, 242 + h + z * .36, button, z, W));
    },
    beats: [.3, .8, 1.5],
  },
});
