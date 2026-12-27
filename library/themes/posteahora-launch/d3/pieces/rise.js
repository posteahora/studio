// Growth over time: views by month, orders by week. Lengths are true to the values, counted from zero (look talk: the areas).
// Props: title (one or two lines), labels and values (three to six), names (the labels in full, look talk), unit (after a
// value: "k", "%"), note ("in thousands"). times: when the growth starts, when the last value is said.
import {heading, mostOf, rowsOf} from '../../charts.js';
import {film} from '../../film.js';

export const meta = {duration: 3.6, opens: true};
export const defaults = {title: ['Views per month', ''], labels: ['J', 'F', 'M', 'A', 'M', 'J'], names: ['January', 'February', 'March', 'April', 'May', 'June'], values: ['12', '18', '26', '41', '63', '94'], unit: 'k', note: 'in thousands'};

/** The rows, at least two: a line needs somewhere to start. */
const risen = (labels, values) => { const rows = rowsOf(labels, values), blank = {label: '', shown: '', v: 0}; return rows.length > 1 ? rows : [blank, rows[0] ?? blank]; };
const read = p => { const rows = risen(p.labels, p.values); return {rows, most: mostOf(rows), end: rows.length - 1, top: p.title[1] ? 46 : 0}; };

export const mount = film(defaults, {
  talk: {
    draw: (k, p, t) => {
      const {ground, field: F, pop, bub, come, T, M, on, D, WH} = k, rows = risen(p.names, p.values), most = mostOf(rows), end = rows.length - 1, from = p.title[1] ? 168 : 124;
      const wide = rows.map(row => Math.sqrt(row.v / most) * 122), z = Math.min(1, (556 - from) / wide.reduce((sum, w) => sum + w * .86 + 5, 0)); let y = from;
      return ground(F.g) + heading(k, t, p.title, F.i) + rows.map((row, i) => {
        const w = Math.max(6, wide[i] * z), h = w * .86, me = i % 2, x = me ? 332 - w : 28, top = y, last = i === end, back = last ? F.a : me ? WH : D, at = .2 + i / end; y += h + 5;
        return pop(t, at, me ? 332 : 28, top + h, bub(x, top, w, h, back, {t: me ? 'br' : 'bl', r: h * .42}) + T(x + w / 2, top + h * .5 + w * .13, row.shown, w * .4, on(back), {a: 'middle', w: 900, fit: w * .8})) + come(t, at + .15, me ? 16 : -16, 0, T(me ? x - 14 : x + w + 14, top + h / 2 + 7, row.label, last ? 26 : 20, last ? F.a : F.i, {a: me ? 'end' : 'start', w: last ? 800 : 600, fit: 286 - w}));
      }).join('') + M(332, from + 18, p.note, 15, F.i, {a: 'end', fit: 150});
    },
    beats: [.2, 1.2],
  },
  bolt: {
    draw: (k, p, t) => {
      const {ground, night: N, clip, R, G, T, M, draw, pop, bolt, part, glide, on, grey} = k, {rows, most, end, top} = read(p), X = i => 28 + i * 280 / end, Y = v => 520 - v / most * (315 - top), way = rows.map((row, i) => [X(i), Y(row.v)]), last = way[end], q = glide(part(t, .25, 1.2));
      return ground(N.g) + clip(R(0, 0, 28 + 280 * q, 640, 0, N.o), G([...way, [308, 520], [28, 520]], N.o)) + R(28, 520, 304, 2, 0, grey(.55)) + draw('M' + way.map(a => a.join(' ')).join('L'), N.a, 9, q) + rows.map((row, i) => M(X(i), 546, row.label, 16, grey(.6), {a: 'middle', fit: Math.min(50, 270 / end)})).join('')
        + pop(t, 1.4, ...last, bolt(...last, 74, N.a)) + pop(t, 1.45, last[0] - 60, last[1], T(last[0] - 44, last[1] + 14, `${rows[end].shown} ${p.unit}`, 40, N.i, {a: 'end', w: 900, fit: 150})) + M(28, Y(rows[0].v) - 18, `${rows[0].shown} ${p.unit}`, 16, N.i, {fit: 90}) + heading(k, t, p.title, N.i);
    },
    beats: [.25, 1.4],
  },
  ui: {
    draw: (k, p, t) => {
      const {ground, paper: P, R, O, P: path, T, M, g, clip, cursor, part, glide, mix, blend, grey, ink, hi, V, V3, D, WH} = k, {rows, most, end, top} = read(p), X = i => 46 + i * 268 / end, Y = v => 500 - v / most * (272 - top), q = glide(part(t, .3, 1.7)) * end, i0 = Math.min(end - 1, Math.floor(q)), v = mix(rows[i0].v, rows[i0 + 1].v, q - i0), x = X(q), tag = Math.max(26, Math.min(238, x - 46));
      const line = 'M' + rows.map((row, i) => `${X(i)} ${Y(row.v)}`).join('L'), stroke = (c, w) => path(line, 'none', `stroke="${c}" stroke-width="${w}" stroke-linejoin="round"`), main = ink(V, WH), whole = rows.every(row => /^\d+$/.test(row.shown)), here = q >= end ? rows[end].shown : whole ? String(Math.round(v)) : rows[Math.round(q)].shown;
      return ground(P.g) + heading(k, t, p.title, P.i) + R(20, 132 + top, 320, 428 - top, 22, WH) + [0, .25, .5, .75, 1].map(s => R(40, Y(s * most), 280, 1.5, 0, grey(.88))).join('') + stroke(V3, 5) + clip(R(0, 120, x, 460, 0, D), stroke(main, 7)) + rows.map((row, i) => g(`translate(${X(i)} ${Y(row.v)}) rotate(45)`, R(-8, -8, 16, 16, 2, WH) + R(-6, -6, 12, 12, 1, i <= q + .02 ? main : V3)) + M(X(i), 530, row.label, 15, grey(.4), {a: 'middle', fit: Math.min(60, 260 / end)})).join('')
        + R(x - 1.5, 176 + top, 3, 326 - top, 0, D) + R(tag, 148 + top, 96, 38, 11, D) + T(tag + 48, 175 + top, `${here} ${p.unit}`, 22, hi(D), {a: 'middle', fit: 84}) + O(x, Y(v), 9, WH, `stroke="${D}" stroke-width="4"`) + cursor(x + 3, Y(v) + 4, 1.7);
    },
    beats: [.3, 2],
  },
  cutout: {
    draw: (k, p, t) => {
      const {ground, paper: P, g, sow, torn, R, T, M, draw, part, soft, snap} = k, {rows, most, end, top} = read(p), step = 316 / (end + 1), w = Math.min(64, step - 8); sow(8);
      return ground(P.g) + heading(k, t, p.title, P.i) + rows.map((row, i) => { const h = Math.max(4, row.v / most * (330 - top)), x = 22 + i * step + (step - w) / 2, q = snap(part(t, .2 + i * .65 / end, .4)), s = torn(x, 520 - h, w, h, i === end ? P.o : P.i, {j: 4}); return q <= 0 ? '' : g(`translate(0 ${(h + 130) * (1 - q)})`, s + T(x + w / 2, 520 - h - 13, row.shown, 20, P.i, {a: 'middle', fit: step - 4})); }).join('') + R(0, 520, 360, 120, 0, P.g) + R(20, 520, 320, 4, 0, P.i)
        + rows.map((row, i) => M(22 + (i + .5) * step, 548, row.label, 17, P.i, {a: 'middle', fit: step - 4})).join('') + M(28, 122 + top, p.note, 16, P.i, {fit: 200}) + ((x, y) => draw(`M${x - 26} ${y + 8}C${x - 40} ${y - 24} ${x + 28} ${y - 34} ${x + 30} ${y}C${x + 32} ${y + 30} ${x - 28} ${y + 30} ${x - 26} ${y + 2}`, P.a, 6, soft(part(t, 1.4, .4))))(22 + (end + .5) * step, 504 - Math.max(4, rows[end].v / most * (330 - top)));
    },
    beats: [.2, 1.4],
  },
});
