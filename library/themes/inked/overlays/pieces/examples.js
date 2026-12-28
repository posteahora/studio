// Two or three pictures of the user's, thrown on the shot like cards. Under the face.
// Props: images (two or three), labels (one for each, may be left out). times: each picture.
import {piece} from '../../kit.js';

export const meta = {duration: 3.6, live: true, over: true};
export const defaults = {images: [], labels: []};

export const mount = piece(defaults, {beats: [.1, .45, .8], draw(k, {labels}, t, {left}) {
  const {shown, slam, tag, bye, is, range} = k, n = Math.max(2, Math.min(3, k.pictures)), w = n > 2 ? 104 : 148, h = 112, gap = n > 2 ? 100 : 152;
  return bye(left, range(n).map(i => { const x = 180 + (i - (n - 1) / 2) * gap; return slam(t, .1 + i * .35, x, 426, shown(i, x - w / 2, 368 + (i % 2) * is(10, 0, 8, -8), w, h, {turn: is([-6, 3, 6], [-1.5, 1, -1], [-5, 2, 5], [-3, -3, -3])[i], slope: is(0, 0, 0, 8)}) + (labels[i] ? tag(x, 462 + (i % 2) * 6, labels[i], 17, {room: w + 4}) : '')); }).join(''));
}});
