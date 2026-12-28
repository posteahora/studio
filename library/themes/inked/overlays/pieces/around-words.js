// Short words in balloons that pop up round the head: doubts, questions, what people say. Behind the back.
// Props: items (three to five, one or two words each). times: each of them.
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, over: true, wraps: true, person: true, says: true};
export const defaults = {items: ['Too late?', 'Too dear?', 'No time', 'Who needs it?']};

export const mount = piece(defaults, {beats: [.1, .4, .7, 1, 1.3], draw(k, {items}, t, {left}) {
  const {balloon, words, small, mid, pop, bye, K, W, A, is, g, sized, wide} = k, at = [[74, 122], [286, 146], [180, 92], [58, 210], [302, 226]], order = items.length > 4 ? at : items.length > 3 ? [at[0], at[1], at[3], at[4]] : [at[0], at[1], at[4]];
  return bye(left, items.slice(0, 5).map((s, i) => { const [x, y] = order[i] ?? at[i], z = Math.min(21, sized(s, 21, 112, small)), a = Math.max(38, wide(s, z, small) / 2 + 17); return pop(t, .1 + i * .3, x, y, g({y: Math.sin(t * 2 + i * 1.7) * 3}, balloon(x, y, Math.min(a, x - 8, 352 - x), 29, x + (180 - x) * .42, y + 50, W, 4) + words(small, x, y + mid(z), s, z, K, {a: 'middle', fit: 2 * Math.min(a, x - 8, 352 - x) - 16}))); }).join(''));
}});
