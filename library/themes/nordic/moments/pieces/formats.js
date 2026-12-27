// One video, three shapes: the window goes from 9:16 to 4:5 to square, and its ratio is written above it. The head is always in it.
// Props: names (three ratios or networks). times: when each is said.
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {names: ['9:16', '4:5', '1:1']};

export const mount = piece(defaults, {
  draw({paper, me, frame, D, K, swap, fade, bye, stay, ease, clamp}, {names}, t, {left}) {
    const q = stay(t, .1, .7, left), back = 1 - stay(9, 0, 1, left); let v = frame([66, 100, 228, 385], [66, 150, 228, 285], ease(t, 1.3, .6)); v = frame([0, 0, 360, 640], frame(v, [66, 178, 228, 228], ease(t, 2.5, .6)), Math.min(q, 1 - back)); const [x, y, w, h] = v, corner = (X, Y, a, b) => D(`M${X - a * 8} ${Y + b * 10}V${Y - b * 8}H${X + a * 10}`, 1, K, HAIR, {o: clamp(q)});
    return paper() + me(x, y, w, h, q) + corner(x, y, 1, 1) + corner(x + w, y, -1, 1) + corner(x, y + h, 1, -1) + corner(x + w, y + h, -1, -1) + fade(bye(left), swap(180, 78, names, [.6, 1.5, 2.7], 46, K, t, {a: 'middle'}));
  },
  beats: [.6, 1.4, 2.6],
}, {shot: true, stands: 4.4});
