// A list said one by one. A full screen.
// Props: title (two to four words), items (two to five, one to four words each). times: when each item is said.
import {piece} from '../../kit.js';

export const meta = {duration: 4.4, live: true, says: true};
export const defaults = {title: 'You will need', items: ['A phone', 'Window light', 'One idea', 'Ten minutes']};

export const mount = piece(defaults, {beats: [.5, 1.1, 1.7, 2.3, 2.9], draw(k, {title, items}, t) {
  const {scene, heading, row, low, is, slam, badge, g} = k, list = items.slice(0, 5), n = list.length, top = low(title) + 26, h = Math.min(62, (486 - top) / n - 11), a = [.5, 1.1, 1.7, 2.3, 2.9], start = top + (486 - top - n * (h + 11)) * .3;
  return scene(t, {cy: 330, f: is(k.C, k.C)}) + heading(t, title) + list.map((s, i) => row(t, a[i], 28 + is(i % 2 * 10, 0, i % 2 * 12 - 6, (n - i) * 5 - 10), start + i * (h + 11), is(292, 304, 300, 296), h, s, {sign: 'check', i, size: Math.min(28, h * .5)})).join('');
}});
