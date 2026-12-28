// What a whole is made of: two to four areas that fill the screen, true to their shares. Props: title, names, values ("52 %"). times: when each is said.
import {countUp, rowsOf} from '../../charts.js';
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'Where the money goes', names: ['Materials', 'Work', 'Design', ''], values: ['52 %', '31 %', '17 %', '']};

export const mount = piece(defaults, {
  draw({paper, ups, clip, R, T, S, K, M, on, A, quiet, pale, ease}, {title, names, values}, t) {
    const rows = rowsOf(names, values), all = rows.reduce((sum, r) => sum + r.v, 0) || 1, fills = [M, quiet, A, pale]; let y = 128;
    return paper() + ups(24, 112, title, K, t, .1) + rows.map((r, i) => {
      const h = 360 * r.v / all - 2, top = y, q = ease(t, .4 + i * .55, .8), z = Math.min(40, h * .72), base = top + Math.min(h / 2 + z * .36, 48), ink = on(fills[i]); y += h + 2;
      return clip(24, top, 312 * q, h, R(24, top, 312, h, fills[i]) + T(40, base, countUp(r.said, q), z, ink, {fit: 120}) + S(320, base - (z > 30 ? 3 : 0), r.name, ink, 'end', 1, {fit: 160}));
    }).join('');
  },
  beats: [.4, .95, 1.5, 2.05],
});
