// The opening line, over the person: two short lines, the second one on the colour that stands out. For the first seconds.
// Props: lines (two). times: when each line is said.
import {film} from '../../film.js';

export const meta = {duration: 3.4, live: true};
export const defaults = {lines: ['I edit videos', 'from the chat']};

export const mount = film(defaults, {
  talk: {
    draw: ({pop, up, bub, rot, O, T, ink, V, L, D, WH, part, glide, mix}, {lines: [a, b]}, t) => {
      const q = glide(part(t, .5, .28));
      return pop(t, .1, 36, 500, bub(24, 424, mix(92, 262, q), 66, WH, {t: 'bl', r: 31}) + (q < 1 ? [0, 1, 2].map(i => O(52 + i * 18, 457 - Math.max(0, Math.sin(t * 10 - i)) * 7, 6.5, V, `opacity="${1 - q}"`)).join('') : ''))
        + up(t, .62, T(155, 469, a, 33, D, {w: 700, a: 'middle', fit: 222}), 10) + pop(t, 1.15, 322, 590, rot(-3, 210, 544, bub(76, 502, 256, 80, L, {t: 'br', r: 38}) + T(204, 556, b, 42, ink(D, L), {a: 'middle', fit: 214})), .45);
    },
    beats: [.5, 1.15],
  },
  bolt: {
    draw: ({G, T, cut, poly, bolt, edge, on, hi, V, part, glide, snap, mix}, {lines: [a, b]}, t) => {
      const y = mix(760, 462, snap(part(t, .1, .45))), w = glide(part(t, .95, .38)), x = 360 * w;
      return G([...edge(y), [360, 720], [0, 720]], V) + cut(t, .4, 524, 48, T(28, 524, a, 52, on(V), {fit: 304})) + (w > 0 ? poly([[0, 520], [x + 16, 520], [x - 6, 558], [x + 14, 554], [x - 22, 620], [0, 620]], T(28, 582, b, 52, hi(V), {fit: 304})) : '') + (w > 0 && w < 1 ? bolt(x, 564, 120, hi(V), -6) : '');
    },
    beats: [.4, .95],
  },
  ui: {
    draw: ({g, R, T, typed, span, select, cursor, on, V, L, part, soft, glide, mix}, {lines: [a, b]}, t) => {
      const q = glide(part(t, 1.15, .5)), w = mix(150, 304, q), h = mix(40, 80, q), come = glide(part(t, .85, .3)), size = Math.min(1, 216 / span(a, 32, {w: 700})) * 32;
      return R(28, 430, 248 * soft(part(t, .05, .25)), 54, 0, V) + T(44, 469, typed(a, t, .2, .6), 32, on(V), {w: 700, fit: 216, of: a}) + (t < .85 ? R(48 + span(typed(a, t, .2, .6), size, {w: 700}), 440, 4, 34, 2, on(V)) : '')
        + (t > .8 ? g('', R(28, 496, w, h, 0, L) + g(`translate(28 496) scale(${w / 304} ${h / 80})`, T(18, 56, b, 50, on(L), {fit: 268})) + select(28, 496, w, h, V), part(t, .8, .15)) : '') + (t > .85 ? g(`translate(${70 * (1 - come)} ${50 * (1 - come)})`, cursor(24 + w, 492 + h, 1.7), part(t, .85, .15)) : '');
    },
    beats: [.2, .85],
  },
  cutout: {
    draw: ({drop, rot, torn, T, ransom, span, draw, sow, on, D, L, part, glide}, {lines: [a, b]}, t) => {
      sow(5); const words = b.split(/\s+/), size = Math.min(47, 47 * 296 / Math.max(1, span(b, 47, {ls: 0}) + words.length * 4)); let x = 28, n = 0;
      return drop(t, .12, 150, 448, -10, rot(-2, 150, 448, torn(28, 420, 250, 56, D) + T(48, 460, a, 32, on(D), {w: 700, fit: 212})))
        + words.map((word, i) => { const s = ransom(t, .6 + n * .05, word, x, 520, size, 3 + i * 5, 320); x += span(word, size, {ls: 0}) + size * .3; n += word.length; return s; }).join('') + draw('M40 572C120 558 230 558 326 568', L, 9, glide(part(t, 1.65, .4)));
    },
    beats: [.12, .6],
  },
}, {over: true, lift: 48});
