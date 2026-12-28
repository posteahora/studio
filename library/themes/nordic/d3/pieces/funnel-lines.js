// From many to few: three figures and three lines as long as they are. Props: title, values (three, the greatest first), names (what each is).
// times: when each is said.
import {countUp, rowsOf} from '../../charts.js';
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'From the view to the booking', values: ['1.200', '480', '96'], names: ['watch the video', 'open the profile', 'book']};

export const mount = piece(defaults, {
  draw({paper, titled, T, S, R, K, M, cell, wide, ease, part}, {title, values, names}, t) {
    return paper() + titled(t, title) + rowsOf(names, values).map((r, i) => { const y = 236 + i * 106, a = .5 + i * .7, q = ease(t, a, .8); return T(24, y - 14, countUp(r.said, q), 52, K, {o: part(t, a, .2), fit: 140}) + S(24 + Math.min(140, wide(r.said, 52)) + 12, y - 14, r.name, K, 'start', part(t, a + .3, .3)) + R(24, y, 260, 1, cell) + R(24, y - 2, 260 * r.share * q, 5, M); }).join('');
  },
  beats: [.5, 1.2, 1.9],
});
