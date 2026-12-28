// Of a hundred who see it, how many come in and how many buy. Widths, areas and counts are true to the values.
// Props: title (one or two lines), values (three, falling), labels (what each group does), share (two lines, look cutout:
// what the last value is of the one before it, "1 in 4" "of them buys"). times: when each value is said.
import {heading, rowsOf} from '../../charts.js';
import {film} from '../../film.js';

export const meta = {duration: 3.8, opens: true};
export const defaults = {title: ['Of 100 people', ''], values: ['100', '24', '6'], labels: ['see you', 'come in', 'buy'], share: ['1 in 4', 'of them buys']};

const read = p => { const rows = rowsOf(p.labels, p.values), first = Math.max(1e-9, rows[0]?.v ?? 1); return [0, 1, 2].map(i => rows[i] ?? {label: '', shown: '', v: 0}).map(row => ({...row, q: Math.max(0, Math.min(1, row.v / first))})); };

export const mount = film(defaults, {
  talk: {
    // a hundred bubbles; those who stay keep their colour
    draw: (k, p, t) => {
      const {ground, field: F, T, M, g, bub, part, land, span, WH} = k, rows = read(p), [, two, three] = rows.map(row => Math.round(row.q * 100)), a = part(t, .95, .35), b = part(t, 1.65, .35), now = rows[t > 1.65 ? 2 : t > .95 ? 1 : 0], size = 76, w = Math.min(190, span(now.shown, size, {w: 900}));
      return ground(F.g) + T(28, 112, now.shown, size, t > 1.65 ? F.a : F.i, {w: 900, fit: 190}) + M(44 + w, 108, now.label, 24, F.i, {fit: 296 - w}) + Array.from({length: 100}, (_, i) => {
        const c = i % 10, r = Math.floor(i / 10), place = (i * 37 + 11) % 100, group = place < three ? 2 : place < two ? 1 : 0, u = land(part(t, .05 + (c + r) * .025, .3)), gone = group === 0 ? a : group === 1 ? b : 0, z = (group === 2 ? 1 + .18 * b : 1) * Math.max(.001, u);
        return u <= 0 ? '' : g(`translate(${42 + c * 30.6} ${170 + r * 39}) scale(${z})`, bub(-12, -11, 24, 21, group === 2 && b > 0 ? F.a : WH, {t: 'bl', r: 9}), 1 - .78 * gone);
      }).join('');
    },
    beats: [.05, .95, 1.65],
  },
  bolt: {
    draw: (k, p, t) => {
      const {ground, night: N, g, G, T, M, pop, bolt, on, span, part, snap, WH} = k, rows = read(p), colours = [N.o, WH, N.a];
      return ground(N.g) + heading(k, t, p.title, N.i) + rows.map((row, i) => { const w = Math.max(3, row.q * 332), y = (p.title[1] ? 180 : 150) + i * 126, q = snap(part(t, .2 + i * .4, .4)), inside = w > 230, ink = inside ? on(colours[i]) : N.i, x = inside ? 24 : w + 22, wide = Math.min(128, span(row.shown, 64, {w: 900})); return q <= 0 ? '' : g(`translate(${-380 * (1 - q)} 0)`, G([[0, y], [w + 6, y - 7], [w - 3, y + 40], [w + 9, y + 37], [w - 4, y + 86], [0, y + 90]], colours[i]) + T(x, y + 62, row.shown, 64, inside ? ink : colours[i], {w: 900, fit: 128}) + M(x + wide + 12, y + 60, row.label, 20, ink, {fit: (inside ? w - 12 : 344) - x - wide - 12})); }).join('') + (rows[2].q > .25 ? '' : pop(t, 1.35, 300, 470, bolt(300, 480, 76, N.a)));
    },
    beats: [.2, .6, 1],
  },
  ui: {
    draw: (k, p, t) => {
      const {ground, paper: P, R, T, M, select, come, cursor, part, soft, glide, mix, on, V, L, D, WH} = k, rows = read(p), top = p.title[1] ? 172 : 140, high = 512 - top, box = q => { const s = Math.sqrt(q); return [328 - 296 * s, 512 - high * s, 296 * s, high * s]; }, to = (a, b, u) => a.map((v, i) => mix(v, b[i], u));
      const all = box(1), some = to(all, box(rows[1].q), glide(part(t, .6, .5))), few = to(some, box(rows[2].q), glide(part(t, 1.35, .5))), away = glide(part(t, 1.8, .35)), q = soft(part(t, .1, .35));
      const words = (at, [x, y, w, h], row, c) => come(t, at, 0, 20, w > 96 ? T(x + 14, y + Math.min(52, h * .5), row.shown, 44, c, {w: 900, fit: w - 28}) + M(x + 15, y + Math.min(74, h * .5 + 24), row.label, 16, c, {fit: w - 28}) : T(x + w / 2, y + h * .5, row.shown, Math.min(42, h * .45), c, {a: 'middle', w: 900, fit: w - 12}) + M(x + w / 2, y + h * .75, row.label, Math.min(14, h * .16), c, {a: 'middle', fit: w - 10}));
      return ground(P.g) + heading(k, t, p.title, P.i) + (q > 0 ? R(...all, 10, V, `opacity="${q}"`) + T(52, top + 70, rows[0].shown, 66, on(V), {w: 900, fit: 230}) + M(54, top + 98, rows[0].label, 19, on(V), {fit: 220}) : '') + (t > .6 ? R(...some, 8, WH) + select(...some, D) + words(1, some, rows[1], D) : '') + (t > 1.35 ? R(...few, 6, L) + select(...few, V) + words(1.75, few, rows[2], on(L)) : '') + cursor(...(t < 1.35 ? [some[0] - 2, some[1] - 2] : [few[0] - 2 - 44 * away, few[1] - 2 + 52 * away]), 1.8);
    },
    beats: [.1, .6, 1.35],
  },
  cutout: {
    draw: (k, p, t) => {
      const {ground, paper: P, g, O, P: path, drop, rot, draw, part, soft, shadow, WH} = k, rows = read(p), n = Math.round(12 * (rows[1].v > 0 ? Math.min(1, rows[2].v / rows[1].v) : 0)), order = [1, 6, 8, 3, 11, 4, 9, 2, 7, 0, 10, 5], lit = order.slice(0, n);
      const person = (x, y, c) => g(`translate(${x} ${y}) scale(1.65)`, O(0, -22, 11, c) + path('M-20 24V10a20 20 0 0 1 40 0V24Z', c)), at = i => [62 + i % 4 * 79, 232 + Math.floor(i / 4) * 112];
      return ground(P.g) + heading(k, t, p.share, P.i, P.a) + Array.from({length: 12}, (_, i) => { const [x, y] = at(i); return drop(t, .12 + i * .05, x, y, 14, rot(i * 31 % 11 - 5, x, y, g('translate(3 6)', person(x, y, shadow), .2) + `<g stroke="${WH}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${person(x, y, lit.includes(i) && t > .95 ? P.o : P.i)}</g>`)); }).join('') + lit.map((i, j) => { const [x, y] = at(i); return draw(`M${x + 12} ${y - 64}C${x - 52} ${y - 72} ${x - 54} ${y + 46} ${x} ${y + 47}C${x + 56} ${y + 47} ${x + 52} ${y - 60} ${x - 10} ${y - 67}`, P.a, 5, soft(part(t, .95 + j * .5 / n, .35))); }).join('');
    },
    beats: [.12, .5, .95],
  },
});
