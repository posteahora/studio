// The speaker moves into a window and two or three bars grow under it, so that the figures and the face are seen together.
// Props: names (two or three), values ("38"). times: when each is said.
import {countUp, rowsOf} from '../../charts.js';
import {piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {names: ['Mon', 'Wed', 'Sat'], values: ['14', '22', '38']};

export const mount = piece(defaults, {
  draw({paper, me, frame, S, R, T, K, M, on, pale, wide, ease, part, glide, clamp}, {names, values}, t, {left}) {
    const q = Math.min(ease(t, .1, .8), glide(clamp((left - .05) / .55))), rows = rowsOf(names, values), top = rows.findIndex(r => r.share === 1), o = clamp((left - .5) / .25);
    return paper() + rows.map((r, i) => {
      const y = 358 + i * 44, u = ease(t, .9 + i * .35, .7), w = 180 * r.share * u, room = wide(r.said, 28) + 20, out = 180 * r.share < room, fill = i === top ? M : pale;
      return S(24, y + 26, r.name, K, 'start', part(t, .8 + i * .3, .3) * o, {fit: 74}) + R(104, y, w, 38, fill, o) + T(out ? 104 + w + 10 : 104 + w - 10, y + 28, countUp(r.said, u), 28, out ? K : on(fill), {a: out ? 'start' : 'end', fit: 0, o: part(t, 1.1 + i * .35, .3) * o});
    }).join('') + me(...frame([0, 0, 360, 640], [104, 84, 232, 262], q), q);
  },
  beats: [.9, 1.25, 1.6],
}, {shot: true, stands: 4.4});
