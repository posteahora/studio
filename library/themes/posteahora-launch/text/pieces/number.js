// One number that counts up to its value, with a line above and a word below: "Post to 15 networks". Say only a true number.
// Props: before, number (1 to 9999, whole), after. times: when the number is said.
import {film} from '../../film.js';

export const meta = {duration: 3.4, live: true};
export const defaults = {before: 'Post to', number: 15, after: 'networks'};

const whole = n => Math.max(1, Math.min(9999, Math.round(n)));
const SPOTS = [[40, 120], [108, 84], [186, 104], [262, 78], [322, 130], [34, 214], [326, 226], [28, 318], [334, 326], [40, 424], [322, 430], [70, 520], [146, 556], [226, 560], [300, 518]];

export const mount = film(defaults, {
  talk: {
    draw: ({ground, field, pop, up, bub, g, R, T, on, V, V3, L, D, WH, part, glide}, p, t) => {
      const last = whole(p.number), q = glide(part(t, .5, 1.25)), n = Math.max(1, Math.round(q * last)), shown = Math.min(last, SPOTS.length), jump = q < 1 ? .09 * Math.abs(Math.sin(q * shown * Math.PI)) : 0;
      return ground(field.g) + (t > .5 ? SPOTS.slice(0, shown).map(([x, y], i) => { const c = [L, WH, D, V3][i % 4], ink = [V, V, L, D][i % 4]; return pop(t, .5 + Math.max(0, (i - .3) / shown), 180, 320, bub(x - 28, y - 25, 56, 46, c, {t: i % 2 ? 'br' : 'bl', r: 19}) + R(x - 13, y - 9, 26, 5, 2.5, ink) + R(x - 13, y + 1, 17, 5, 2.5, ink)); }).join('') : '')
        + pop(t, .05, 90, 430, bub(72, 196, 216, 216, WH, {t: 'bl', r: 78}) + T(180, 238, p.before, 24, D, {w: 700, a: 'middle', fit: 140}) + g(`translate(180 306) scale(${1 + jump}) translate(-180 -306)`, T(180, 344, n, 124, V, {w: 900, a: 'middle', of: last, fit: 184})) + T(180, 384, p.after, 34, D, {w: 700, a: 'middle', fit: 150}));
    },
    beats: [.6],
  },
  bolt: {
    draw: ({ground, field, up, cut, poly, shake, g, T, on, hi, V2, part, glide, mix}, p, t) => {
      const last = whole(p.number), q = glide(part(t, .35, 1.3)), y = mix(480, 168, q), figure = c => T(180, 430, Math.round(mix(1, last, q)), 296, c, {w: 900, a: 'middle', ls: -.06, of: last, fit: 330}), top = field.g;
      return ground(top) + g(`translate(${shake(t, 1.65)} 0)`, up(t, .05, figure(V2)) + poly([[0, y + 20], [150, y - 14], [134, y + 12], [250, y - 16], [236, y + 10], [360, y - 20], [360, 660], [0, 660]], figure(hi(top)))) + cut(t, .2, 130, 40, T(28, 130, p.before, 54, on(top), {fit: 304})) + cut(t, 1.6, 544, 60, T(332, 544, p.after, 84, on(top), {a: 'end', fit: 304}));
    },
    beats: [.35],
  },
  ui: {
    draw: ({ground, field, up, clip, g, R, T, cursor, on, V, V2, L, D, WH, grey, ink, part, soft, glide, mix}, p, t) => {
      const last = whole(p.number), count = String(last).length, now = mix(1, last, glide(part(t, .4, 1.3))), w = 280 / Math.max(2, count), x0 = 180 - w * count / 2, come = soft(part(t, .05, .3)), press = t > .4 && t < 1.7 ? Math.abs(Math.sin(t * 16)) * .1 : 0, move = glide(part(t, .15, .25));
      // each wheel turns with the one to its right, as on a counter
      const wheel = i => { const unit = 10 ** (count - 1 - i), raw = now / unit, turn = Math.floor(raw) + (unit === 1 ? raw % 1 : Math.max(0, (raw % 1) * 10 - 9)); return clip(R(x0 + i * w, 190, w, 230, 0, WH), [0, 1].map(j => { const digit = Math.floor(turn) + j; return digit < 1 && i < count - 1 ? '' : T(x0 + i * w + w / 2, 370 + (j - turn % 1) * 220, digit % 10, Math.min(210, w * 1.6), D, {w: 900, a: 'middle', ls: 0, fit: 200}); }).join('')); };
      return ground(field.g) + up(t, .05, T(28, 132, p.before, 54, on(field.g), {fit: 304})) + g(`translate(0 ${30 * (1 - come)})`, R(24, 184, 312, 250, 34, V2) + R(24, 174, 312, 250, 34, WH) + Array.from({length: count}, (_, i) => wheel(i)).join('') + Array.from({length: count - 1}, (_, i) => R(x0 + (i + 1) * w - 1, 196, 2, 206, 1, grey(.86))).join(''), come)
        + up(t, .2, R(24, 496, 150, 84, 28, D) + R(56, 532, 86, 12, 6, grey(.55)) + g(`translate(261 538) scale(${1 - press}) translate(-261 -538)`, R(186, 496, 150, 84, 28, L) + R(225, 532, 72, 12, 6, ink(D, L)) + R(255, 502, 12, 72, 6, ink(D, L)))) + up(t, 1.7, T(28, 476, p.after, 40, on(field.g), {w: 700, fit: 304})) + cursor(mix(330, 282, move), mix(640, 556, move), 2.2 - press * 3);
    },
    beats: [.4],
  },
  cutout: {
    draw: ({ground, field, g, rot, drop, torn, draw, sow, R, O, T, on, hi, V, L, D, W, WH, shadow, part, glide}, p, t) => {
      const last = whole(p.number), leaves = Math.min(9, last), list = Array.from({length: leaves}, (_, i) => i === leaves - 1 ? last : 1 + Math.round((last - 1) * (i / Math.max(1, leaves - 1)) ** 1.2)); let pages = '';
      for (let i = leaves - 1; i >= 0; i--) {
        const end = i === leaves - 1, u = end ? 0 : part(t, .3 + i * .15, .3); if (u >= 1 || (!end && i > 1 && t < .28 + (i - 1) * .15)) continue;
        pages += g(`translate(${-240 * u * (i % 2 ? -1 : 1)} ${460 * u * u - 60 * u}) rotate(${(i % 2 ? 1 : -1) * 40 * u} 180 300)`, rot(i * 5 % 5 - 2, 180, 310, R(79, 197, 210, 250, 3, shadow, 'opacity=".2"') + R(75, 190, 210, 250, 3, WH) + R(75, 190, 210, 44, 3, end ? L : D) + O(125, 212, 8, W) + O(235, 212, 8, W) + T(180, 402, list[i], 170, end ? V : D, {w: 900, a: 'middle', ls: -.05, fit: 186})));
      }
      sow(77); const head = torn(28, 86, 304, 72, D), foot = torn(120, 478, 208, 78, L);
      return ground(field.g) + pages + drop(t, .05, 180, 122, -6, rot(-2, 180, 122, head + T(180, 140, p.before, 50, on(D), {a: 'middle', fit: 264}))) + drop(t, 1.7, 224, 516, 9, rot(-3, 224, 516, foot + T(224, 537, p.after, 56, on(L), {w: 900, a: 'middle', fit: 178}))) + draw('M250 270C190 222 70 262 74 344C78 428 270 432 286 344C294 288 210 244 130 268', L, 9, glide(part(t, 1.95, .5)));
    },
    beats: [.3],
  },
});
