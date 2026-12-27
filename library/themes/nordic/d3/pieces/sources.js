// Where people come from: two or three heavy bars, their words turning light where the bar passes under them. Props: title, names, values ("48 %").
// times: when each is said.
import {countUp, rowsOf} from '../../charts.js';
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'Where they come from', names: ['Instagram', 'Google', 'Friends'], values: ['48 %', '32 %', '20 %']};

export const mount = piece(defaults, {
  draw({paper, ups, clip, R, T, K, M, on, quiet, ease, part}, {title, names, values}, t) {
    return paper() + ups(24, 112, title, K, t, .1) + rowsOf(names, values).map((r, i) => { const y = 134 + i * 116, a = .4 + i * .5, q = ease(t, a, .9), fill = i ? quiet : M, words = c => T(38, y + 44, r.name, 31, c, {o: part(t, a, .3)}) + T(38, y + 86, countUp(r.said, q), 30, c, {o: part(t, a + .1, .2)}); return words(K) + clip(24, y, 312 * r.share * q, 104, R(24, y, 312, 104, fill) + words(on(fill))); }).join('');
  },
  beats: [.4, .9, 1.4],
});
