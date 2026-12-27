// What it costs, and that it costs less or nothing now. Only the true prices of what is offered.
// Props: before, after ("$29", "$0"), word ("Free", look talk). times: when the old price and the new one are said.
import {film} from '../../film.js';

export const meta = {duration: 3.2, live: true};
export const defaults = {before: '$29', after: '$0', word: 'Free'};

export const mount = film(defaults, {
  talk: {
    draw: ({pop, raised, bub, T, g, on, V, L}, {word, after}, t) => pop(t, .02, 60, 526, raised(bub(48, 404, 264, 114, V, {t: 'bl', r: 46}))) + pop(t, .28, 180, 462, T(180, 484, word, 68, on(V), {a: 'middle', w: 900, fit: 216})) + pop(t, .95, 296, 408, g(`rotate(${8 * Math.sin(t * 4)} 296 408)`, bub(254, 382, 82, 50, L, {t: 'bl', r: 21}) + T(295, 416, after, 26, on(L), {a: 'middle', w: 900, fit: 64}))),
    beats: [.28, .95],
  },
  bolt: {
    draw: ({come, pop, raised, G, T, bolt, slanted, draw, on, part, soft, V, L, D}, {before, after}, t) => come(t, 0, -360, 0, t > .78 ? pop(t, .78, 180, 466, bolt(180, 466, 178, L, -6) + raised(G(slanted(104, 432, 152, 74, 14), D) + T(180, 490, after, 60, on(D), {a: 'middle', w: 900, fit: 124})), .35) : raised(G(slanted(96, 414, 168, 100, 18), V) + T(180, 486, before, 70, on(V), {a: 'middle', w: 900, fit: 134}))) + (t > .66 && t < .95 ? draw('M296 398L186 458L226 462L84 532', L, 10, soft(part(t, .66, .12))) : ''),
    beats: [.05, .78], lift: 14,
  },
  ui: {
    draw: ({come, raised, R, P, T, clip, cursor, on, grey, pale, part, glide, V, L, D, WH}, {before, after}, t) => {
      const q = glide(part(t, .6, .4)), press = Math.sin(part(t, .5, .22) * Math.PI);
      return come(t, 0, 0, 150, raised(R(48, 404, 264, 124, 24, WH) + clip(R(60, 414, 170, 104, 14, D), R(60, 414, 170, 104, 0, q > .9 ? L : pale) + [before, after].map((s, i) => T(145, 494 + (i - q) * 104, s, 78, q > .9 ? on(L) : D, {a: 'middle', w: 900, fit: 148})).join('')) + R(242, 414, 58, 48, 12, pale) + R(242, 470, 58, 48, 12, V) + P('M260 438H282M271 427V449', 'none', `stroke="${grey(.55)}" stroke-width="5" stroke-linecap="round"`) + P('M260 494H282', 'none', `stroke="${on(V)}" stroke-width="6" stroke-linecap="round"`)) + cursor(276, 498 - 4 * press, 1.8));
    },
    beats: [.05, .6],
  },
  cutout: {
    draw: ({come, g, G, O, T, P, raised, draw, drop, rot, hi, on, part, soft, V, L, D, WH}, {before, after}, t) => come(t, 0, 0, -420, g(`rotate(${14 * Math.sin(t * 5) * Math.exp(-t * 1.1) - 6} 180 380)`, P('M180 424C154 408 172 390 204 396', 'none', `stroke="${D}" stroke-width="4"`) + raised(G([[180, 404], [252, 444], [252, 540], [108, 540], [108, 444]], WH) + G([[180, 413], [244, 449], [244, 532], [116, 532], [116, 449]], V)) + O(180, 430, 7, WH) + T(180, 482, before, 36, on(V), {a: 'middle', w: 700, fit: 108}) + draw('M142 480L220 460', L, 7, soft(part(t, .75, .2))) + drop(t, 1, 180, 512, 14, rot(-4, 180, 512, T(180, 526, after, 46, hi(V), {a: 'middle', w: 900, fit: 112})))), .6),
    beats: [.05, .95], lift: 20,
  },
}, {over: true, lift: 30});
