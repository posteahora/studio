// From many to few with pictures: three windows as wide as their figures. Props: title, images (three of the user's own), values (the greatest
// first), names (what each is). times: when each is said.
import {countUp, rowsOf} from '../../charts.js';
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'From the view to the booking', images: [], values: ['1.200', '480', '96'], names: ['watch the video', 'open the profile', 'book']};

export const mount = piece(defaults, {
  draw({paper, ups, clip, ph, T, S, K, wide, ease, part}, {title, values, names}, t) {
    return paper() + ups(24, 112, title, K, t, .1) + rowsOf(names, values).map((r, i) => { const y = 134 + i * 118, a = .4 + i * .65, q = ease(t, a, .8), w = 312 * r.share; return clip(24, y, w * q, 72, ph(i, 24, y, Math.max(w, 96), 72)) + T(24, y + 101, countUp(r.said, q), 30, K, {o: part(t, a, .2), fit: 120}) + S(24 + Math.min(120, wide(r.said, 30)) + 10, y + 101, r.name, K, 'start', part(t, a + .3, .3)); }).join('');
  },
  beats: [.4, 1.05, 1.7],
});
