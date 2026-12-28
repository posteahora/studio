// The stages of a job on a scale of weeks (or days, or months). Props: title, names (two to four stages), from, to (where each starts and ends,
// counted from 0: "1", "4"), length (how many weeks the scale has, up to 12). times: when each stage is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'Six weeks', names: ['Plan', 'Building', 'Paint', 'Furniture'], from: ['0', '1', '4', '5'], to: ['1', '4', '5.5', '6'], length: 6};

export const mount = piece(defaults, {
  draw({paper, titled, T, R, K, M, cell, small, quiet, range, ease, part, clamp}, {title, names, from, to, length}, t) {
    const n = Math.round(clamp(length, 1, 12)), s = 312 / n, rows = names.map((name, i) => ({name, a: clamp(Number(from[i]) || 0, 0, n), b: clamp(Number(to[i]) || 0, 0, n)})).filter(r => r.name);
    return paper() + titled(t, title) + range(n + 1).map(i => R(24 + i * s - (i === n ? 1 : 0), 160, 1, 300 * ease(t, .2 + i * .05, .6), cell)).join('')
      + rows.map(({name, a, b}, i) => { const y = 226 + i * 70, at = .6 + i * .5, late = a > n / 2; return R(24 + a * s, y, Math.max(0, b - a) * s * ease(t, at, .7), 4, M) + T(24 + (late ? b : a) * s, y - 12, name, 26, K, {a: late ? 'end' : 'start', o: part(t, at, .3), fit: 200}); }).join('') + range(n).map(i => small(24 + (i + .5) * s, 482, i + 1, quiet, 'middle', part(t, .3, .4))).join('');
  },
  beats: [.6, 1.1, 1.6, 2.1],
});
