// The speaker above and the list of tasks below, each ticked off as it is said. For a plan, homework, a checklist.
// Props: items (two or three short tasks). times: when each is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {items: ['Write the hook', 'Film in one take', 'Cut the pauses']};

export const mount = shared(defaults, {beats: [.8, 1.6, 2.4], draw(k, {items}, t, {left}) {
  const {scene, over, frame, room, stay, bye, plate, badge, pop, M, ink, ss, is, slide, G, N2, look, R, Q} = k, list = items.slice(0, 3), n = list.length, q = stay(t, .1, .5, left), [x, y, w, h] = room([60, 80, 240, 224], q), hh = 48;
  return scene(t, {calm: true}) + frame(x, y, w, h, q) + bye(left, slide(t, .4, 0, 60, plate(28, 334, 304, n * hh + 10)) + list.map((s, i) => { const yy = 339 + hh * (i + .5), a = .8 + i * .8; return slide(t, .5 + i * .06, 0, 40, R(48, yy - 12, 24, 24, ink.dim, look === 'mobile' ? 8 : 0, .55) + M(88, yy + ss(23) * is(.5, .3, .5, .36, .36), s, ss(23), ink.ink, {fit: 228})) + pop(t, a, 60, yy, badge(60, yy, is(15, 15, 15, 16, 13), 'check', G)); }).join('')) + over();
}}, {shot: true, stands: 4.4});
