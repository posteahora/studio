// A question to the viewer with two or three answers, and the right one. A full screen.
// Props: question, items (two or three short answers), right (the number of the right one, from 1). times: the question, then the right answer.
import {piece} from '../../kit.js';

export const meta = {duration: 4.4, live: true, says: true};
export const defaults = {question: 'What makes people stay?', items: ['The first line', 'The music', 'The price'], right: 1};

export const mount = piece(defaults, {
  platformer: {
    draw(k, {question, items, right}, t) {
      const {sky, ground, lines, X, W, N, Y, S3, Q, block, M, coin, slide, hop, g, shake, part, blink, plus, range} = k, list = items.slice(0, 3), n = list.length, h = 54, top = 296, done = t > 2.5, ok = Number(right) - 1;
      return sky(t) + ground(568) + slide(t, .1, 0, -50, lines(X, 28, 134, question, 28, W, {room: 304, most: 3})) + list.map((s, i) => { const y = top + i * 78, on = done && i === ok, bump = on ? -14 * Math.sin(Math.PI * part(t, 2.5, .22)) : 0; return hop(t, .8 + i * .2, g({y: bump}, block(32, y, 296, h, done ? on ? Y : Q : S3) + M(54, y + 35, s, 17, done && !on ? k.N2 : N, {fit: 232}))) + (on ? coin(298, y - 6 - 30 * Math.sin(Math.PI * part(t, 2.55, .5)) + 32 * part(t, 2.6, .4), 3, t) + plus(t, 2.6, 180, y - 4) : ''); }).join('');
    },
    beats: [.3, 2.5],
  },
  quest: {
    draw(k, {question, items, right}, t) {
      const {field, tree, win, lines, T, M, L, N, N2, Y, W, px, slide, blink, ease, sprite, pop} = k, list = items.slice(0, 3), ok = Number(right) - 1, seen = t < 1.5 ? 0 : t < 2 ? Math.min(1, list.length - 1) : ok, done = t > 2.5;
      return field(t) + tree(44, 560, 6) + tree(312, 566, 6) + slide(t, .1, 0, -200, win(24, 104, 312, 146) + lines(T, 46, 152, question, 42, W, {room: 268, most: 3, lead: .92, q: (t - .2) * 1.8})) + slide(t, .9, 0, 120, win(24, 286, 312, 40 + list.length * 50, N2, done ? Y : L) + list.map((s, i) => { const y = 336 + i * 50, on = i === (done ? ok : seen); return (on ? px(['x...', 'xx..', 'xxx.', 'xxxx', 'xxx.', 'xx..', 'x...'], 48 + (blink(t) ? 3 : 0), y - 23, 3.8, {x: Y}) : '') + M(76, y, s, 33, done ? on ? Y : k.Q : W, {fit: 212}); }).join('')) + pop(t, 2.55, 306, 322 + ok * 50, sprite('gem', 306, 322 + ok * 50, 3));
    },
    beats: [.3, 2.5],
  },
  arcade: {
    draw(k, {question, items, right}, t) {
      const {night, scan, lines, T, M, Y, S, H, W, N, N2, N3, R, slide, flash, blink, range, part, bar} = k, list = items.slice(0, 3), ok = Number(right) - 1, done = t > 2.5, inks = [Y, S, H], left = Math.max(0, 9 - Math.floor(Math.max(0, t - .6) * 4.6));
      return night(t) + lines(T, 180, 140, question.toUpperCase(), 25, Y, {a: 'middle', room: 310, most: 3, q: (t - .1) * 2}) + list.map((s, i) => { const y = 284 + i * 66, on = done && i === ok; return slide(t, .7 + i * .16, i % 2 ? 340 : -340, 0, R(24, y, 312, 52, on && blink(t, 5) ? W : on ? Y : N2) + R(24, y, 50, 52, done && !on ? N3 : inks[i]) + T(50, y + 37, 'ABC'[i], 24, N, {a: 'middle'}) + M(92, y + 35, s.toUpperCase(), 17, on ? N : done ? k.Q : W, {fit: 230})); }).join('') + bar(28, 500 - (3 - list.length) * 66, 304, 14, 9, done ? 0 : left, left < 4 ? H : S) + scan() + flash(t, 2.5, .5);
    },
    beats: [.3, 2.5],
  },
  mobile: {
    draw(k, {question, items, right}, t) {
      const {R, S, O, blend, S3, W, N, G, Q, H, lines, X, T, button, pop, icon, confetti, part, slide, g, orb} = k, back = blend(S, W, .16), list = items.slice(0, 3), ok = Number(right) - 1, done = t > 2.5;
      return R(0, 0, 360, 640, S) + O(330, 130, 90, back) + O(30, 330, 60, back) + O(310, 560, 110, back) + pop(t, .1, 180, 150, lines(X, 180, 142, question, 42, W, {a: 'middle', room: 306, most: 3, lead: 1})) + list.map((s, i) => { const y = 294 + i * 76, on = done && i === ok; return pop(t, .8 + i * .16, 180, y + 28, g({at: [180, y + 28], s: on ? 1 + .06 * Math.sin(Math.PI * part(t, 2.5, .35)) : 1}, button(34, y, 292, 56, done ? on ? G : blend(Q, W, .2) : W) + T(58, y + 38, s, 27, on ? W : N, {fit: 196, ...(on ? {stroke: N, sw: 4} : {})}) + (on ? orb(290, y + 28, 19, G) + icon('check', 290, y + 28, 24, W) : ''))); }).join('') + confetti(t, 2.55, 180, 310 + ok * 76, 30);
    },
    beats: [.3, 2.5],
  },
  world: {
    draw(k, {question, items, right}, t) {
      const {N, N2, N3, R, F, S2, lines, T, M, X, Y, W, S3, Q, slide, part, ease, O, icon, streets, g} = k, list = items.slice(0, 3), ok = Number(right) - 1, done = t > 2.5, n = list.length;
      return g({at: [180, 320], s: 1.3, turn: -5}, streets({water: false})) + R(0, 0, 360, 640, N, 0, .62) + slide(t, .1, -80, 0, R(28, 106, 44, 6, Y) + lines(T, 28, 166, question, 54, W, {room: 304, most: 2, lead: .98})) + list.map((s, i) => { const y = 270 + i * 72, on = i === ok, q = on ? ease(t, 2.05, .45) : 0; return slide(t, .8 + i * .14, -120, 0, F([[28, y], [332, y], [318, y + 56], [28, y + 56]], done && on ? Y : N2) + (on && !done ? F([[28, y], [28 + 304 * q, y], [28 + Math.max(0, 304 * q - 14), y + 56], [28, y + 56]], N3) : '') + R(28, y, 6, 56, done && on ? W : Y) + T(52, y + 40, s, 34, done && on ? k.on(Y) : done ? Q : W, {fit: 220}) + (done && on ? icon('check', 292, y + 28, 28, k.on(Y)) : M(296, y + 36, i + 1, 20, Q, {a: 'middle'}))); }).join('');
    },
    beats: [.3, 2.5],
  },
});
