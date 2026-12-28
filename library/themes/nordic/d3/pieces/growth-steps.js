// Growth in columns, and the last one is a window with a picture. Props: title, labels (three to six, short), values (one for each), images (one of
// the user's own). times: when the growth starts, when the last value is said.
import {countUp, rowsOf} from '../../charts.js';
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'Orders a month', labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], values: ['12', '15', '19', '24', '30', '41'], images: []};

export const mount = piece(defaults, {
  draw({paper, ups, clip, ph, R, T, K, W, pale, small, quiet, ease, part}, {title, labels, values}, t) {
    const rows = rowsOf(labels, values), n = rows.length, step = 262.4 / n, w = step - 2.4, foot = 462;
    return paper() + ups(24, 112, title, K, t, .1) + rows.map((r, i) => {
      const a = .3 + i * 1 / Math.max(1, n - 1), q = ease(t, a, .7), full = 300 * r.share, h = full * q, x = 24 + i * step, last = i === n - 1, label = small(x + w / 2, foot + 24, r.name, last ? K : quiet, 'middle', part(t, a, .3), 17, {fit: w - 2});
      if (!last || full < 60) return R(x, foot - h, w, h, last ? K : pale) + T(x + w / 2, foot - h - 8, r.said, 18, last ? K : quiet, {a: 'middle', w: 400, o: part(t, a + .5, .3), fit: w}) + label;
      return clip(x, foot - h, w, h, ph(0, x, foot - full, w, full, 1, .45) + T(x + w / 2, foot - full + 44, countUp(r.said, q), 36, W, {a: 'middle', fit: w - 8})) + label;
    }).join('');
  },
  beats: [.3, 1.3],
});
