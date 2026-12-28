// A week by hours: the darker the window, the more people, and the fullest one is framed. Props: title, days (seven letters), hours (four), grid
// (four rows of seven values, one row an hour: "1 1 2 2 3 3 3"), best (the answer in words). times: when the days are said, when the best time is.
import {listOf} from '../../charts.js';
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'When it is full', days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], hours: ['9 h', '12', '16', '19'], grid: ['1 1 1 2 2 3 3', '2 2 3 3 3 5 4', '2 2 2 3 4 4 3', '3 3 3 4 4 4 3'], best: 'Saturday, 12 h'};

export const mount = piece(defaults, {
  draw({paper, ups, up, R, D, T, K, small, quiet, range, ease, part}, {title, days, hours, grid, best}, t) {
    const rows = grid.map(line => { const v = listOf(line, 7); return range(7).map(i => Math.max(0, v[i] ?? 0)); }), most = Math.max(1e-9, ...rows.flat()), r = Math.max(0, rows.findIndex(row => row.includes(most))), c = Math.max(0, rows[r].indexOf(most)), z = 32.5;
    return paper() + ups(24, 112, title, K, t, .1) + rows.map((row, y) => row.map((v, x) => R(56 + x * z, 164 + y * 62, z - 2, 60, K, (.07 + .93 * (v / most) ** 1.6) * ease(t, .3 + (x + y) * .09, .45))).join('')).join('') + days.map((s, i) => T(56 + i * z + z / 2 - 1, 154, s, 17, K, {a: 'middle', w: 400, ls: 0, fit: z - 4, o: part(t, .2 + i * .05, .3)})).join('')
      + hours.map((s, i) => T(24, 164 + i * 62 + 36, s, 17, quiet, {w: 400, ls: 0, fit: 28, o: part(t, .2 + i * .05, .3)})).join('') + (t > 1.7 ? D(`M${54 + c * z} ${162 + r * 62}h${z + 2}v64h${-z - 2}Z`, ease(t, 1.7, .4), K, 2) : '') + up(24, 464, best, 46, K, t, 1.8);
  },
  beats: [.3, 1.8],
});
