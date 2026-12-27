// What a whole is made of: where the views come from, what the money goes to. Up to four parts, the greatest first; areas and
// lengths are true to the values. Props: title (one or two lines), labels and values (two to four, in percent, together 100;
// a network named as Instagram, TikTok, YouTube or Facebook gets its sign), unit. times: when each part is said.
import {heading, mostOf, networkOf, rowsOf} from '../../charts.js';
import {film} from '../../film.js';

export const meta = {duration: 3.6, opens: true};
export const defaults = {title: ['Where do they', 'come from?'], labels: ['Instagram', 'TikTok', 'YouTube', 'Facebook'], values: ['42', '28', '18', '12'], unit: '%'};

const read = p => { const rows = rowsOf(p.labels, p.values).map(row => ({...row, sign: networkOf(row.label), said: `${row.shown}${p.unit}`})); return {rows, sum: Math.max(1e-9, rows.reduce((all, row) => all + row.v, 0)), most: mostOf(rows)}; };

export const mount = film(defaults, {
  talk: {
    draw: (k, p, t) => {
      const {ground, paper: P, pop, g, bub, net, T, on, V3, L} = k, {rows, most} = read(p), at = [[112, 278], [262, 240], [258, 398], [104, 448]], colours = [P.o, P.i, L, V3];
      return ground(P.g) + heading(k, t, p.title, P.i, P.a) + rows.map((row, i) => { const s = Math.max(24, Math.sqrt(row.v / most) * 166), h = s * .88, [x, y] = at[i], back = colours[i], sign = row.sign >= 0; return pop(t, .2 + i * .2, x, y + h / 2, g(`translate(0 ${3 * Math.sin(t * 2.2 + i)})`, bub(x - s / 2, y - h / 2, s, h, back, {t: i % 2 ? 'br' : 'bl', r: h * .42}) + (sign ? net(row.sign, x, y - h * .2, s / 170 * 1.25 + .12, on(back), back) : T(x, y - h * .08, row.label, s * .17, on(back), {a: 'middle', w: 700, fit: s * .78})) + T(x, y + h * .28, row.said, s * .27, on(back), {a: 'middle', w: 900, fit: s * .72}))); }).join('');
    },
    beats: [.2, .4, .6, .8],
  },
  bolt: {
    draw: (k, p, t) => {
      const {ground, night: N, come, G, net, T, M, on, part, V3, WH} = k, {rows, sum} = read(p), colours = [N.o, WH, V3, N.a], from = p.title[1] ? 176 : 138, room = 548 - from; let y = from;
      return ground(N.g) + heading(k, t, p.title, N.i) + rows.map((row, i) => { const h = row.v / sum * room, a = y, back = colours[i], size = Math.max(12, Math.min(74, h * .52)), sign = row.sign >= 0 && h > 40; y += h; return come(t, .15 + i * .16, i % 2 ? 360 : -360, 0, G([[0, a + (i ? 24 : 0)], [360, a - (i ? 24 : 0)], [360, a + h - 23], [0, a + h + 25]], back) + (sign ? net(row.sign, 48, a + h / 2 + 12, .95, on(back), back) : '') + T(332, a + h / 2 + size * .34 - 18, row.said, size, on(back), {a: 'end', w: 900, fit: 130}) + M(sign ? 84 : 28, a + h / 2 + (sign ? 17 : 20), row.label, Math.max(12, Math.min(18, h * .5)), on(back), {fit: sign ? 110 : 166})); }).join('') + (part(t, .95, .1) > 0 ? G([[0, 572], [360, 524], [360, 640], [0, 640]], N.g) : '');
    },
    beats: [.15, .31, .47, .63],
  },
  ui: {
    draw: (k, p, t) => {
      const {ground, night: N, R, T, clip, come, net, on, part, glide, count, grey, WH} = k, {rows, sum} = read(p), colours = [N.o, WH, N.a, grey(.55)], from = p.title[1] ? 172 : 136, gap = Math.min(74, (556 - from - 106) / rows.length); let x = 28;
      return ground(N.g) + heading(k, t, p.title, N.i) + clip(R(28, from, 304 * glide(part(t, .2, .7)), 76, 16, WH), rows.map((row, i) => { const w = row.v / sum * 304, a = x; x += w; return R(a, from, w - (i < rows.length - 1 ? 2 : 0), 76, 0, colours[i]); }).join('')) + rows.map((row, i) => { const y = from + 98 + i * gap, sign = row.sign >= 0; return come(t, .55 + i * .17, 0, 50, R(28, y, 304, gap - 10, 16, grey(.17)) + R(40, y + (gap - 50) / 2, 40, 40, 11, colours[i]) + (sign ? net(row.sign, 60, y + (gap - 50) / 2 + 20, .62, on(colours[i]), colours[i]) : '') + T(94, y + gap / 2 + 3, row.label, 22, on(grey(.17)), {w: 600, fit: 130}) + T(318, y + gap / 2 + 5, count(row.said, glide(part(t, .55 + i * .17, .6))), 30, on(grey(.17)), {a: 'end', of: row.said, fit: 84})); }).join('');
    },
    beats: [.55, .72, .89, 1.06],
  },
  cutout: {
    draw: (k, p, t) => {
      const {ground, field: F, g, G, drop, net, T, on, mix, shadow, V3, WH} = k, {rows, sum} = read(p), colours = [F.a, WH, F.o, V3], cx = 180, cy = 350, r = 142; let a = -Math.PI / 2;
      return ground(F.g) + heading(k, t, p.title, F.i, F.a) + rows.map((row, i) => {
        const b = a + row.v / sum * 2 * Math.PI, m = (a + b) / 2, e = i ? 5 : 12, share = row.v / sum, way = [[cx, cy]], back = colours[i]; for (let j = 0; j <= 24; j++) { const z = mix(a, b, j / 24), w = r + (j % 2 ? 2.2 : -1.6); way.push([cx + w * Math.cos(z), cy + w * Math.sin(z)]); } a = b;
        const far = r * (.7 - share * .24), x = cx + far * Math.cos(m), y = cy + far * Math.sin(m), z = Math.max(.42, Math.min(1, share * 1.9 + .2)), sign = row.sign >= 0;
        return drop(t, .15 + i * .2, cx, cy, 14, g(`translate(${Math.cos(m) * e} ${Math.sin(m) * e})`, G(way, shadow, 'opacity=".22" transform="translate(4 7)"') + G(way, back, `stroke="${WH}" stroke-width="5" stroke-linejoin="round"`) + (sign ? net(row.sign, x, y - 15 * z, z, on(back), back) : T(x, y - 4 * z, row.label, 18 * z + 3, on(back), {a: 'middle', w: 700, fit: r * (.3 + share)})) + T(x, y + 32 * z, row.said, 34 * z, on(back), {a: 'middle', w: 900, fit: r * (.3 + share)})));
      }).join('');
    },
    beats: [.15, .35, .55, .75],
  },
});
