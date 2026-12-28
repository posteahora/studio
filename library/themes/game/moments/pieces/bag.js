// The speaker above, and below them the slots of a bag that fill one by one: what you need, what is included. The things are pictures.
// Props: images (three or four), title, items (a word for each). times: when each thing is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {images: [], items: ['Flour', 'Butter', 'Time']};

export const mount = shared(defaults, {beats: [.7, 1.2, 1.7, 2.2], draw(k, {items}, t, {left}) {
  const {scene, over, frame, room, stay, bye, plate, shown, pop, note, W, N2, S3, look, is, slide} = k, q = stay(t, .1, .5, left), [x, y, w, h] = room([54, 84, 252, 230], q), list = items.slice(0, 4), n = Math.max(1, list.length), u = Math.min(94, 304 / n - 8), gap = (304 - u * n) / Math.max(1, n - 1 || 1), at = i => n === 1 ? 180 - u / 2 : 28 + i * (u + gap);
  return scene(t, {calm: true}) + frame(x, y, w, h, q) + bye(left, list.map((s, i) => slide(t, .35, 0, 60, plate(at(i), 350, u, u, look === 'mobile' ? S3 : N2)) + pop(t, .7 + i * .5, at(i) + u / 2, 350 + u / 2, shown(i, at(i), 350, u, u)) + (t > .7 + i * .5 ? note(at(i) + u / 2, 350 + u + 34, s, 23, W, {a: 'middle', fit: u + 8}) : '')).join('')) + over();
}}, {shot: true, stands: 4.4});
