// Days of a month crossed off one by one. A full screen.
// Props: title, value (how many are done), of (28 to 31), label. times: the figure.
import {piece} from '../../kit.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {title: 'A month without gaps', value: 18, of: 30, label: 'days with a post'};

export const mount = piece(defaults, {beats: [2], draw(k, {title, value, of, label}, t) {
  const {is, scene, heading, low, plate, F, box, line, M, T, K, W, Y, C, P, A, range, part, tag, slam, big, shout, g, on, black} = k, n = Math.min(31, of), cols = 7, rows = Math.ceil(n / cols), top = low(title) + 40, w = 292, cell = w / cols, h = Math.min(44, (404 - top) / rows), x = 180 - w / 2, seen = Math.floor(value * part(t, .3, 1.6)), f = is(Y, Y, Y, P);
  return scene(t, {cy: 320, calm: true, f: is(C, C)}) + heading(t, title) + plate(x - 8, top - 26, w + 16, rows * h + 34, is(W, A, W, W)) + F(box(x - 8, top - 26, w + 16, 20), P, {stroke: K, sw: 4}) + [.2, .8].map(q => line([[x + w * q, top - 34], [x + w * q, top - 16]], K, 7, 1, {cap: 'round'})).join('') + range(n).map(i => { const cx = x + i % cols * cell, cy = top + Math.floor(i / cols) * h, on_ = i < seen, z = h * .46; return (on_ ? F(box(cx + 2, cy + 2, cell - 4, h - 4), f, {stroke: K, sw: 2.6}) : '') + M(cx + cell / 2, cy + h / 2 + z * .34, i + 1, z, on_ ? on(f) : K, {a: 'middle', fit: cell}) + (on_ ? line([[cx + 8, cy + h - 9], [cx + cell - 8, cy + 9]], black ? W : P, 4, 1, {cap: 'round'}) : ''); }).join('') + slam(t, 2, 180, 444, g({x: 180, y: 444, turn: is(-3, 0, -1.5, -4)}, tag(-88, -26, value, 42, {face: big, f, h: 58, turn: 0, room: 110}) + tag(48, -20, label, 22, {turn: 0, room: 190, h: 46})));
}});
