// The next part loads in front of the speaker: they shrink, a bar fills, and the picture comes back with the new chapter. For "and now".
// Props: title, tip (a short true tip while it loads). times: when the title is said.
import {shared} from '../../parts.js';

export const meta = {duration: 3.6, live: true, opens: true, says: true};
export const defaults = {title: 'Next: the edit', tip: 'Cut before you add music'};

export const mount = shared(defaults, {beats: [.4], draw(k, {title, tip}, t, {left}) {
  const {scene, over, frame, room, stay, bye, slide, gauge, lines, X, note, W, Y, is, part, look} = k, q = stay(t, .1, .5, left), [x, y, w, h] = room([90, 86, 180, 186], q), z = is(27, 48, 26, 42, 52), v = Math.min(1, [0, .22, .3, .62, .7, .94, 1][Math.floor(part(t, .7, 1.7) * 6)] ?? 1);
  return scene(t, {calm: true}) + frame(x, y, w, h, q) + bye(left, slide(t, .4, 0, 30, lines(X, 180, 336, title, z, look === 'arcade' ? Y : W, {a: 'middle', room: 306, most: 2, e: 5})) + slide(t, .6, 0, 30, gauge(48, 412, 264, v, {h: 20, n: 12})) + (tip ? slide(t, .8, 0, 20, note(180, 480, tip, 22, W, {a: 'middle', fit: 310})) : '')) + over();
}}, {shot: true, stands: 3.6});
