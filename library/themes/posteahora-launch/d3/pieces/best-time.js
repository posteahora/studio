// When to post: the days and the hours the viewers are there. Sizes and shades are true to the values.
// Props: title (one or two lines), days (seven letters), hours (four), grid (four rows of seven values, one row an hour:
// "30 22 35 28 40 18 14"), best (the answer in words), from and to (look cutout: the hours on the clock, 0 to 24).
// times: when the days are said, when the best time is.
import {heading} from '../../charts.js';
import {film} from '../../film.js';

export const meta = {duration: 3.6, opens: true};
export const defaults = {title: ['When do they', 'watch you?'], days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], hours: ['9:00', '13:00', '19:00', '22:00'], grid: ['30 22 35 28 40 18 14', '45 40 52 48 60 42 38', '62 58 70 66 100 74 60', '40 38 44 46 72 80 50'], best: 'Friday, 19:00', from: 18, to: 21};

/** The values as four rows of seven, the greatest, and where it stands. */
function read(p) {
  const rows = p.grid.map(line => { const row = line.split(/[\s;]+/).map(Number); return Array.from({length: 7}, (_, i) => Number.isFinite(row[i]) ? Math.max(0, row[i]) : 0); }), most = Math.max(1e-9, ...rows.flat()), r = Math.max(0, rows.findIndex(row => row.includes(most))), c = Math.max(0, rows[r].indexOf(most));
  return {rows, most, r, c};
}

export const mount = film(defaults, {
  talk: {
    draw: (k, p, t) => {
      const {ground, field: F, M, T, R, pop, bub, hi, D, WH} = k, {rows, most, r, c} = read(p);
      return ground(F.g) + heading(k, t, p.title, F.i, F.a) + p.days.map((day, i) => M(88 + i * 39, 192, day, 15, F.i, {a: 'middle', w: 800, fit: 34})).join('') + rows.map((row, y) => M(22, 248 + y * 74, p.hours[y], 15, F.i, {fit: 42}) + row.map((v, x) => { const s = Math.max(3, Math.sqrt(v / most) * 43), cx = 88 + x * 39, cy = 242 + y * 74; return pop(t, .15 + (x + y) * .06, cx, cy, bub(cx - s / 2, cy - s * .45, s, s * .88, x === c && y === r && t > 1.1 ? F.a : WH, {t: 'bl', r: s * .4})); }).join('')).join('') + pop(t, 1.15, 180, 528, R(28, 500, 304, 54, 27, D) + T(180, 537, p.best, 28, hi(D), {a: 'middle', fit: 268}));
    },
    beats: [.15, 1.1],
  },
  bolt: {
    // a day is as high as its hours together
    draw: (k, p, t) => {
      const {ground, night: N, clip, R, G, T, come, part, snap} = k, {rows} = read(p), sums = p.days.map((_, i) => rows.reduce((sum, row) => sum + row[i], 0)), most = Math.max(1e-9, ...sums), top = sums.indexOf(most), room = p.title[1] ? 316 : 360;
      return ground(N.g) + heading(k, t, p.title, N.i, N.a) + sums.map((v, i) => { const h = v / most * room, x = 22 + i * 46, q = snap(part(t, .2 + i * .09, .4)); return q <= 0 || h < 1 ? '' : clip(R(0, 524 - h * q - 8, 360, h * q + 8, 0, N.o), G([[x + 8, 524 - h], [x + 41, 524 - h - 5], [x + 36, 524 - h * .5], [x + 43, 524 - h * .5 - 3], [x + 34, 524], [x, 524]], i === top ? N.a : N.o)); }).join('') + p.days.map((day, i) => T(38 + i * 46, 552, day, 22, i === top ? N.a : N.i, {a: 'middle', fit: 40})).join('')
        + come(t, 1.2, 0, 20, T(Math.max(90, Math.min(270, 42 + top * 46)), 524 - room - 14, p.best, 19, N.a, {a: 'middle', fit: 150}));
    },
    beats: [.2, 1.2],
  },
  ui: {
    draw: (k, p, t) => {
      const {ground, paper: P, M, R, T, raised, select, cursor, hi, part, soft, glide, mix, grey, pale, V, D} = k, {rows, most, r, c} = read(p), q = glide(part(t, .8, .6)), y0 = p.title[1] ? 190 : 150, high = 68, x = 64 + c * 40, y = y0 + r * (high + 5), shade = v => `opacity="${(.1 + .9 * v / most).toFixed(3)}"`, low = y + high + 12, box = low + 50 > 516 ? y - 64 : low;
      return ground(P.g) + heading(k, t, p.title, P.i) + p.days.map((day, i) => M(82 + i * 40, y0 - 10, day, 15, grey(.4), {a: 'middle', w: 800, fit: 36})).join('') + rows.map((row, j) => M(56, y0 + j * (high + 5) + high / 2 + 5, p.hours[j], 13, grey(.4), {a: 'end', fit: 44}) + row.map((v, i) => { const u = soft(part(t, .1 + (i + j) * .05, .25)); return u <= 0 ? '' : `<g opacity="${u.toFixed(3)}">${R(64 + i * 40, y0 + j * (high + 5), 37, high, 7, pale) + R(64 + i * 40, y0 + j * (high + 5), 37, high, 7, V, shade(v))}</g>`; }).join('')).join('')
        + (q >= 1 ? select(x, y, 37, high, D) + raised(R(Math.max(24, Math.min(140, x - 150)), box, 196, 52, 16, D) + T(Math.max(24, Math.min(140, x - 150)) + 98, box + 35, p.best, 25, hi(D), {a: 'middle', fit: 168})) : '') + cursor(mix(90, x + 18, q), mix(560, y + 24, q), 1.9);
    },
    beats: [.1, 1.4],
  },
  cutout: {
    draw: (k, p, t) => {
      const {ground, paper: P, come, drop, rot, O, G, T, P: path, draw, part, soft, glide, mix, shadow, WH} = k, cx = 180, cy = 330, r = 138, start = p.from, long = Math.max(0, Math.min(12, ((p.to - p.from) % 24 + 24) % 24)), q = glide(part(t, .7, .8)), angle = h => h / 12 * 2 * Math.PI - Math.PI / 2, at = (a, far) => [cx + Math.cos(a) * far, cy + Math.sin(a) * far], late = start >= 12, [hx, hy] = at(angle(start + long * q), 80);
      return ground(P.g) + heading(k, t, p.title, P.i, P.a) + drop(t, .1, cx, cy, 14, rot(-3, cx, cy, O(cx + 5, cy + 8, r, shadow, 'opacity=".22"') + O(cx, cy, r, WH) + (q > 0 ? G([[cx, cy], ...Array.from({length: 21}, (_, i) => at(angle(start + long * q * i / 20), r - 44))], k.V) : '') + Array.from({length: 12}, (_, i) => { const [x, y] = at(angle(i), r - 26); return T(x, y + 9, late ? i ? i + 12 : 12 : i || 12, i % 3 ? 18 : 26, k.D, {a: 'middle'}); }).join('') + path(`M${cx} ${cy}L${hx} ${hy}`, 'none', `stroke="${k.D}" stroke-width="10" stroke-linecap="round"`) + O(cx, cy, 11, k.D))) + come(t, 1.4, 0, 24, T(180, 516, p.best, 34, P.i, {a: 'middle', fit: 300})) + draw('M60 534C120 548 210 546 296 528', P.a, 7, soft(part(t, 1.6, .35)));
    },
    beats: [.1, .7, 1.4],
  },
});
