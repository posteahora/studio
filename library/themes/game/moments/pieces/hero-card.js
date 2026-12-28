// The speaker's own shot shrinks into a player's card with a name and up to three strengths. For introductions.
// Props: name, role, items [{label, value}] (value 0 to 10, may be left out). times: when the name is said, then each strength.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {name: 'Clara', role: 'pastry chef', items: [{label: 'Dough', value: 9}, {label: 'Patience', value: 7}]};

export const mount = shared(defaults, {beats: [.7, 1.4, 1.9, 2.4], draw(k, {name, role, items}, t, {left}) {
  const {scene, over, frame, room, stay, bye, gauge, slide, fs, ss, W, Y, soft, part, lines, X, note, is} = k, q = stay(t, .1, .55, left), [x, y, w, h] = room([62, 92, 236, 232], q), list = items.slice(0, 2);
  return scene(t, {calm: true}) + frame(x, y, w, h, q) + bye(left, slide(t, .7, 0, 40, X(180, 372, name, fs(46), k.look === 'arcade' ? Y : W, {a: 'middle', fit: 310, e: 6}) + note(180, 408, role, 23, W, {a: 'middle', fit: 310}))
    + list.map((e, i) => slide(t, 1.4 + i * .5, -40, 0, note(34, 440 + i * 38, e.label, 22, W, {fit: 116}) + (Number.isFinite(Number(e.value)) ? gauge(158, 424 + i * 38, 168, Number(e.value) / 10 * soft(part(t, 1.5 + i * .5, .5)), {h: 14}) : ''))).join('')) + over();
}}, {shot: true, stands: 4.4});
