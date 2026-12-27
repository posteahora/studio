// Two or three things as columns with their own pictures, as high as their figures. Props: title, images (one for each, the user's own), names,
// values ("42"). times: when each is said.
import {countUp, rowsOf} from '../../charts.js';
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'Most seen today', images: [], names: ['Dish', 'Café', 'Room'], values: ['42', '31', '18']};

export const mount = piece(defaults, {
  draw({paper, ups, clip, ph, T, K, ease, part}, {title, names, values}, t) {
    return paper() + ups(24, 112, title, K, t, .1) + rowsOf(names, values).map((r, i) => { const h = 278 * r.share, q = ease(t, .3 + i * .3, .8), x = 24 + i * 108; return clip(x, 462 - h * q, 96, h * q, ph(i, x, 462 - h, 96, h)) + T(x, 452 - h * q, countUp(r.said, q), i ? 30 : 44, K, {o: part(t, .4 + i * .3, .2), fit: 98}) + ups(x, 488, r.name, K, t, .6 + i * .3, 'start', {fit: 100}); }).join('');
  },
  beats: [.3, .6, .9],
});
