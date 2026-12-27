// A client's words fill with ink as they are said, their picture beside their name. A full screen.
// Props: rows (two to four, up to 14 letters each), name, who, images (their photo). times: when the first word is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {rows: ['I came for', 'the coffee.', 'I stay for', 'the people.'], name: 'Dani', who: 'a regular', images: []};

export const mount = piece(defaults, {
  draw({paper, S, T, K, grey, clip, ph, wide, fitted, ease, part, clamp}, {rows, name, who}, t) {
    const list = rows.filter(Boolean), open = ease(t, .1, .7), said = part(t, .7, 2.4) * list.join('').length; let n = 0;
    return paper() + clip(104, 84 + 130 * (1 - open), 104, 130 * open, ph(0, 104, 84, 104, 130)) + S(222, 102, name, K, 'start', part(t, .5, .4)) + S(222, 126, who, K, 'start', part(t, .6, .4)) + list.map((s, i) => {
      const y = 270 + i * 48, q = clamp((said - n) / s.length), z = fitted(s, 43, 236); n += s.length;
      return T(104, y, s, z, grey, {o: part(t, .35, .4), fit: 0}) + clip(100, y - 40, (wide(s, z) + 8) * q, 54, T(104, y, s, z, K, {fit: 0}));
    }).join('');
  },
  beats: [.7],
});
