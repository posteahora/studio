// Before and after beside the speaker: the old picture is traded for the new one while they stand in their window above.
// Props: images (two: before, after), from, to (a word for each). times: when the new one is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {images: [], from: 'Before', to: 'After'};

export const mount = shared(defaults, {beats: [.6, 1.7], draw(k, {from, to}, t, {left}) {
  const {scene, over, frame, room, stay, bye, shown, slide, pop, note, W, Y, arrow, R, N, prize, confetti, g, look, F} = k, q = stay(t, .1, .5, left), [x, y, w, h] = room([78, 78, 204, 194], q);
  return scene(t, {calm: true}) + frame(x, y, w, h, q) + bye(left, slide(t, .6, -60, 0, shown(0, 28, 312, 130, 134) + (t > 1.7 ? R(28, 312, 130, 134, N, look === 'mobile' ? 18 : 0, .38) : '') + note(93, 482, from, 23, W, {a: 'middle', fit: 130})) + pop(t, 1.4, 180, 379, F([[170, 362], [192, 379], [170, 396]], Y, {stroke: N, sw: 6, under: true})) + pop(t, 1.7, 267, 379, shown(1, 202, 312, 130, 134)) + (t > 1.75 ? note(267, 482, to, 23, Y, {a: 'middle', fit: 130}) : '')) + confetti(t, 1.75, 267, 340, 22) + over();
}}, {shot: true, stands: 4.2});
