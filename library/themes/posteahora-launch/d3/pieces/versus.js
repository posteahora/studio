// Two amounts of the same thing against each other: three hours by hand, ten minutes with the studio. Lengths (look talk:
// areas) are true to `amounts`. Props: title (one or two lines), values (two, as they are written), amounts (the same two in
// one unit: "180", "10"; the first is the greater one), labels (what each is). times: when each is said.
import {amountOf} from '/library/_shared/counted.js';
import {heading} from '../../charts.js';
import {film} from '../../film.js';

export const meta = {duration: 3.6, opens: true};
export const defaults = {title: ['One edited video', ''], values: ['3 h', '10 min'], amounts: ['180', '10'], labels: ['by hand', 'with the studio']};

/** The second amount as a share of the first, 0 to 1. */
const shareOf = p => { const [a, b] = p.amounts.map(amountOf); return a > 0 ? Math.max(0, Math.min(1, b / a)) : 0; };

export const mount = film(defaults, {
  talk: {
    draw: (k, p, t) => {
      const {ground, paper: P, pop, come, bub, T, on} = k, size = 200, s = Math.max(5, size * Math.sqrt(shareOf(p))), small = s < 100, y = 500 - s * .92;
      return ground(P.g) + heading(k, t, p.title, P.i, P.a) + pop(t, .2, 40, 370, bub(28, 176, size, size * .92, P.i, {t: 'bl', r: 74}) + T(128, 274, p.values[0], 70, on(P.i), {a: 'middle', w: 900, fit: 164}) + T(128, 306, p.labels[0], 19, on(P.i), {a: 'middle', w: 700, fit: 156}), .5) + pop(t, .95, 320, 500, bub(326 - s, y, s, s * .92, P.o, {t: 'br', r: s * .37}), .4)
        + come(t, 1.05, 0, 30, small ? T(308 - s, 480, p.values[1], 40, P.i, {a: 'end', w: 900, fit: 270 - s}) + T(308 - s, 506, p.labels[1], 18, P.i, {a: 'end', w: 700, fit: 270 - s}) : T(326 - s / 2, y + s * .5, p.values[1], s * .28, on(P.o), {a: 'middle', w: 900, fit: s * .8}) + T(326 - s / 2, y + s * .68, p.labels[1], Math.max(14, s * .09), on(P.o), {a: 'middle', w: 700, fit: s * .76}));
    },
    beats: [.2, .95],
  },
  bolt: {
    draw: (k, p, t) => {
      const {ground, field: F, clip, G, R, T, M, g, pop, bolt, on, part, snap} = k, top = p.title[1] ? 190 : 160, h = Math.max(4, (490 - top) * shareOf(p)), y = 490 - h, a = snap(part(t, .25, .6)), b = snap(part(t, 1.05, .35)), low = Math.max(top + 60, y);
      return ground(F.g) + heading(k, t, p.title, F.i) + clip(R(0, top - 14, 360, (504 - top) * a, 0, F.o), G([[28, top], [190, top - 10], [180, top + (490 - top) * .42], [196, top + (490 - top) * .41], [186, 490], [28, 490]], F.o)) + T(48, top + 58, p.values[0], 62, on(F.o), {w: 900, fit: 126}) + M(50, top + 84, p.labels[0], 17, on(F.o), {fit: 122})
        + (b <= 0 ? '' : g(`translate(${160 * (1 - b)} 0)`, G([[212, y], [340, y - Math.min(6, h / 3)], [332, 490], [212, 490]], F.a) + T(212, low - 34, p.values[1], 42, F.a, {w: 900, fit: 128}) + M(214, low - 12, p.labels[1], 16, F.i, {fit: 126}))) + R(28, 490, 312, 3, 0, F.i) + (low > top + 170 ? pop(t, 1.2, 290, low - 118, bolt(286, low - 124, 90, F.a)) : '');
    },
    beats: [.25, 1.05],
  },
  ui: {
    draw: (k, p, t) => {
      const {ground, night: N, R, M, T, clip, come, cursor, part, glide, snap, on, grey, WH} = k, q = glide(part(t, .35, .9)), b = snap(part(t, 1.2, .35)), w = Math.max(3, 304 * shareOf(p)), x = 28 + 304 * q, wide = w > 170;
      return ground(N.g) + heading(k, t, p.title, N.i, N.a) + Array.from({length: 13}, (_, i) => R(28 + i * 304 / 12 - 1, 196, 2, i % 4 ? 10 : 18, 0, grey(.55))).join('') + M(28, 284, p.labels[0], 17, N.i, {fit: 180}) + T(332, 284, p.values[0], 26, N.i, {a: 'end', fit: 110}) + R(28, 296, 304, 76, 12, grey(.17)) + R(28, 296, 304 * q, 76, 12, N.o)
        + clip(R(28, 296, 304 * q, 76, 12, WH), Array.from({length: 38}, (_, i) => { const h = 8 + 36 * Math.abs(Math.sin(i * 1.7) * .55 + Math.sin(i * .63) * .45); return R(36 + i * 8, 334 - h / 2, 4, h, 2, on(N.o), 'opacity=".5"'); }).join('')) + M(28, 418, p.labels[1], 17, N.i, {fit: 300}) + R(28, 430, 304, 76, 12, grey(.17))
        + (b <= 0 ? '' : R(28, 430, w * b, 76, Math.min(5, w / 2), N.a) + come(t, 1.25, -20, 0, wide ? T(44, 480, p.values[1], 40, on(N.a), {w: 900, fit: w - 32}) : T(44 + w, 480, p.values[1], 40, N.a, {w: 900, fit: 274 - w}))) + (b < 1 ? R(x - 1.5, 188, 3, 330, 0, N.i, `opacity="${1 - b}"`) + cursor(x, 350, 1.7) : '');
    },
    beats: [.35, 1.2],
  },
  cutout: {
    // the first amount as so many pieces of the second; more than 24 pieces are drawn as 24, and the second one as a strip of its true width
    draw: (k, p, t) => {
      const {ground, field: F, sow, drop, rot, torn, T, M, come, on} = k, ratio = 1 / Math.max(1e-6, shareOf(p)), many = ratio > 24.5, n = many ? 24 : Math.max(1, Math.ceil(ratio - .02)), rest = many ? 1 : ratio - (n - 1), cell = 52, own = many ? Math.max(4, 43 * 24 / ratio) : 43; sow(14);
      const lines = Math.ceil(n / 6), from = 190, below = from + lines * cell + 46;
      return ground(F.g) + heading(k, t, p.title, F.i) + M(28, from - 14, `${p.values[0]} ${p.labels[0]}`, 18, F.i, {fit: 300}) + Array.from({length: n}, (_, i) => { const x = 26 + i % 6 * cell, y = from + Math.floor(i / 6) * cell, w = i === n - 1 ? Math.max(6, 43 * Math.min(1, rest)) : 43; return drop(t, .15 + i * .8 / n, x + w / 2, y + 22, 14, rot(i * 37 % 9 - 4, x + w / 2, y + 22, torn(x, y, w, 43, F.o, {j: 3}) + (many || w < 40 ? '' : T(x + 21, y + 28, p.values[1], 17, on(F.o), {a: 'middle', fit: 35})))); }).join('')
        + drop(t, 1.45, 49, below + 23, 14, rot(-6, 49, below + 23, torn(26, below, own, 46, F.a, {j: 3}))) + come(t, 1.2, 0, 60, T(88, below + 26, p.values[1], 42, F.a, {w: 900, fit: 244}) + M(88, below + 48, p.labels[1], 18, F.i, {fit: 244}));
    },
    beats: [.15, 1.2],
  },
});
