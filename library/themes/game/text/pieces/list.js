// What is inside: three to five short points, each ticked as it is said. A full screen.
// Props: title, items (three to five). times: when each point is said.
import {piece} from '../../kit.js';

export const meta = {duration: 4.4, live: true, says: true};
export const defaults = {title: 'You will need', items: ['A phone', 'Window light', 'One idea', 'Ten minutes']};
const AT = [.5, 1.15, 1.8, 2.45, 3.1];

export const mount = piece(defaults, {
  platformer: {
    draw(k, {title, items}, t) {
      const {sky, ground, lines, X, M, W, N, S3, Y, block, sprite, coin, hop, slide, g, part, plus} = k, list = items.slice(0, 5), gap = Math.min(78, 330 / list.length);
      return sky(t) + ground(568) + slide(t, .05, 0, -40, lines(X, 28, 134, title, 28, W, {room: 304, most: 1})) + list.map((s, i) => { const y = 168 + i * gap, hit = part(t, AT[i], .2), full = hit > 0; return slide(t, .1 + i * .07, 0, 30, g({y: -10 * Math.sin(Math.PI * hit)}, block(32, y, 42, 42, full ? Y : S3) + (full ? sprite('i-check', 53, y + 21, 2.6, {o: N}) : k.T(54, y + 31, '?', 21, N, {a: 'middle'})))) + (full ? hop(t, AT[i] + .05, lines(X, 92, y + 30, s, 17, W, {e: 4, room: 240, most: 1}), {far: 24, d: .35}) : '') + plus(t, AT[i], 53, y - 4, '+1', 13); }).join('');
    }, beats: AT,
  },
  quest: {
    draw(k, {title, items}, t) {
      const {parchment, tree, win, lines, T, M, N, N2, Y, W, L, S3, sprite, slide, pop, R} = k, list = items.slice(0, 5), things = ['potion', 'key', 'scroll', 'gem', 'heart'], h = 92 + list.length * 60;
      return k.field(t) + tree(42, 570, 6) + tree(322, 584, 6) + slide(t, .05, 0, -60, win(24, 104, 312, h) + lines(T, 46, 156, title, 46, Y, {room: 268, most: 1}) + R(46, 170, 268, 4, k.N3) + list.map((s, i) => { const y = 214 + i * 60; return R(46, y - 28, 44, 44, k.N3) + pop(t, AT[i], 68, y - 6, sprite(things[i], 68, y - 6, 3)) + slide(t, AT[i] + .05, 20, 0, M(106, y + 5, s, 34, W, {fit: 206})); }).join(''));
    }, beats: AT,
  },
  arcade: {
    draw(k, {title, items}, t) {
      const {night, scan, lines, T, M, Y, S, H, W, N, N3, N2, R, typed, range, sprite, blink} = k, list = items.slice(0, 5), inks = [Y, S, H, Y, S], gap = Math.min(66, 300 / list.length);
      return night(t) + lines(T, 180, 146, title.toUpperCase(), 27, Y, {a: 'middle', room: 308, most: 1}) + list.map((s, i) => { const y = 214 + i * gap, up = s.toUpperCase(), on = t > AT[i], w = k.wide(up, 17, k.small); return (on ? M(28, y, typed(up, t, AT[i], 34), 17, W, {of: up, fit: 220}) + range((256 - Math.min(220, w)) / 13).map(j => t > AT[i] + .3 ? R(38 + Math.min(220, w) + j * 13, y - 5, 4, 4, N3) : '').join('') + (t > AT[i] + .35 ? k.g({at: [318, y - 8], s: 1}, sprite('i-check', 318, y - 8, 2.4, {o: inks[i]})) : '') : R(28, y - 10, 90 + 40 * k.hash(i), 5, N2)); }).join('') + (t > AT[list.length - 1] + .5 && blink(t) ? T(180, 214 + list.length * gap + 8, `${list.length}/${list.length}`, 21, H, {a: 'middle'}) : '') + scan();
    }, beats: AT,
  },
  mobile: {
    draw(k, {title, items}, t) {
      const {R, O, Y, Y2, blend, W, N, G, L, lines, X, T, pop, orb, icon, slide, S, H, part, land} = k, back = blend(Y, W, .24), list = items.slice(0, 5), gap = Math.min(76, 320 / list.length), h = gap - 14;
      return R(0, 0, 360, 640, Y) + O(40, 110, 80, back) + O(330, 340, 70, back) + O(60, 580, 100, back) + slide(t, .05, 0, -40, lines(X, 28, 142, title, 42, W, {room: 304, most: 1})) + list.map((s, i) => { const y = 172 + i * gap, on = t > AT[i]; return slide(t, .1 + i * .08, 0, 60, R(28, y - 4, 304, h + 12, N, 22) + R(33, y + 1, 294, h + 2, on ? W : blend(Y2, W, .45), 18)) + (on ? pop(t, AT[i], 66, y + h / 2 + 2, orb(66, y + h / 2, h * .32, [G, S, H][i % 3]) + icon('check', 66, y + h / 2, h * .42, W)) + pop(t, AT[i] + .06, 200, y + h / 2, T(100, y + h / 2 + 11, s, 28, N, {fit: 210})) : ''); }).join('');
    }, beats: AT,
  },
  world: {
    draw(k, {title, items}, t) {
      const {streets, g, R, N, N2, N3, lines, T, M, Y, W, Q, slide, part, F, icon, ease} = k, list = items.slice(0, 5), gap = Math.min(66, 290 / list.length), done = AT.filter((a, i) => i < list.length && t > a + .2).length;
      return g({at: [180, 320], s: 1.2, turn: 4}, streets()) + R(0, 0, 360, 640, N, 0, .7) + slide(t, .05, -80, 0, lines(T, 28, 150, title.toUpperCase(), 48, W, {room: 236, most: 1}) + M(332, 148, `${done}/${list.length}`, 26, Y, {a: 'end', fit: 70})) + R(28, 168, 304, 6, N3) + R(28, 168, 304 * k.soft(part(t, .2, .1)) * done / list.length, 6, Y) + list.map((s, i) => { const y = 226 + i * gap, on = part(t, AT[i], .25); return slide(t, .15 + i * .08, -40, 0, F([[42, y - 25], [55, y - 12], [42, y + 1], [29, y - 12]], on ? Y : N2, {stroke: on ? Y : Q, sw: 3}) + (on ? icon('check', 42, y - 12, 18 * on, N) : '')) + (on ? slide(t, AT[i], -30, 0, T(74, y, s, 36, W, {fit: 256})) : R(74, y - 16, 120 + 60 * k.hash(i), 8, N3)); }).join('');
    }, beats: AT,
  },
});
