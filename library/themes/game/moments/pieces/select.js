// Choose your player: the speaker in the middle of three, and the pointer stops on them. The others are pictures.
// Props: images (two: the other choices, people or things), title, word (written when the choice falls). times: when it falls.
import {shared} from '../../parts.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {images: [], title: 'Who will help you?', word: 'Your coach'};

export const mount = shared(defaults, {beats: [1.7], draw(k, {title, word}, t, {left}) {
  const {scene, over, heading, frame, room, stay, bye, shown, prize, mix, soft, part, g, R, N, Y, pop, said, confetti, low, look, F, finger} = k, q = stay(t, .1, .55, left), top = Math.max(210, low(title) + 38), [x, y, w, h] = room([96, top, 168, 192], q), on = t > 1.7, at = on ? 1 : Math.floor(t / .28) % 2 ? 2 : 0, px = on ? 180 : at ? 316 : 44;
  const side = (i, cx) => k.slide(t, .3, i ? 90 : -90, 0, g({at: [cx, top + 96], s: .92}, shown(i, cx - 46, top + 26, 92, 140) + (on ? R(cx - 46, top + 26, 92, 140, N, 0, .5) : '')));
  return scene(t, {calm: true}) + bye(left, side(0, 44) + side(1, 316)) + frame(x, y, w, h, q) + bye(left, heading(t, title) + (t > .5 ? F([[px, top - 14], [px - 13, top - 34], [px + 13, top - 34]], Y, {stroke: N, sw: 6, under: true}) : '') + pop(t, 1.75, 180, top + 232, said(180, top + 214, word, k.fs(28), {f: Y}))) + confetti(t, 1.75, 180, top + 60, 28) + over();
}}, {shot: true, stands: 4.2});
