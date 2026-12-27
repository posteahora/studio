// The posts of the week take their days: "I post three times a week", "the whole week is planned".
// Props: days (seven letters, Monday first), on (which three of the seven, "1" to "7"), posts (the three days in short),
// hours (three), dates (three, look cutout), images (look ui and talk). times: when each of the three posts is said.
import {film} from '../../film.js';

export const meta = {duration: 3.2, live: true, wraps: true};
export const defaults = {days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], on: ['1', '3', '5'], posts: ['Mon', 'Wed', 'Fri'], hours: ['9:00', '13:00', '19:00'], dates: ['4', '6', '8']};

const placeOf = value => Math.min(6, Math.max(0, Math.round(Number(value) || 1) - 1));

export const mount = film(defaults, {
  talk: {
    draw: ({pop, raised, bub, card, T, O, check, on, hi, ink, V, L, WH}, {posts, hours}, t) => ['', [[22, 404, 'bl', WH], [122, 452, 'br', L], [56, 500, 'bl', V]].map(([x, y, tail, back], i) => pop(t, .1 + i * .32, tail === 'bl' ? x : x + 216, y + 44, raised(bub(x, y, 216, 42, back, {t: tail, r: 21}) + card(i, x + 7, y + 5, 32, 32, 16) + T(x + 50, y + 29, posts[i], 23, on(back), {fit: 48}) + T(x + 103, y + 29, hours[i], 23, on(back), {w: 500, fit: 68})
      + pop(t, .4 + i * .32, x + 194, y + 21, O(x + 194, y + 21, 12, hi(back)) + check(x + 193, y + 21, 11, ink(back, hi(back)), .26)), .2))).join('')],
    beats: [.1, .42, .74],
  },
  bolt: {
    draw: ({come, G, T, slanted, bolt, on, grey, L, D}, {days, on: which}, t) => { const chosen = which.map(placeOf).sort((a, b) => a - b); return ['', come(t, 0, 0, 120, days.map((day, i) => {
      const n = chosen.indexOf(i), at = .5 + n * .3, lit = n >= 0 && t > at, x = 22 + i * 46;
      return G(slanted(x, 428, 42, 92, 9), lit ? L : D) + T(x + 21, 454, day, 19, on(lit ? L : D), {a: 'middle', w: 700, fit: 26}) + (lit ? come(t, at, 30, -260, bolt(x + 20, 490, 46, on(L)), .16) : G(slanted(x + 12, 484, 18, 8, 3), grey(.3)));
    }).join(''))]; },
    beats: [.5, .8, 1.1],
  },
  ui: {
    draw: ({g, R, M, card, raised, cursor, part, soft, glide, mix, grey, pale, L, V, WH}, {days, on: which}, t) => {
      const come = soft(part(t, 0, .4)), q = glide(part(t, .75, .55)), chosen = which.map(placeOf), target = [chosen[2], 0], cell = (i, row) => [18 + i * 47.4, 86 + row * 56];
      const [tx, ty] = cell(...target), taken = (i, row) => row > 0 ? chosen.includes(i) : i === chosen[0] ? t > .2 : i === chosen[1] ? t > .4 : false;
      return [g(`translate(0 ${-40 * (1 - come)})`, R(14, 50, 332, 268, 16, WH) + days.map((day, i) => M(39 + i * 47.4, 76, day, 13, grey(.45), {a: 'middle', w: 800, fit: 38})).join('') + [0, 1, 2, 3].map(row => days.map((_, i) => {
        const [x, y] = cell(i, row), n = row * 7 + i; return R(x, y, 42, 50, 7, row === 0 && i === target[0] && q > .3 ? L : pale) + (taken(i, row) ? card(n, x + 3, y + 3, 36, 44, 5) : M(x + 8, y + 17, n + 1, 11, grey(.45)));
      }).join('')).join(''), come), t < .35 ? '' : g(`translate(${mix(70, tx + 1, q)} ${mix(430, ty + 1, q)}) scale(${mix(1, .4, q)}) rotate(${-7 * Math.sin(q * 3.14)})`, raised(card(3, 0, 0, 102, 124, 11, q >= 1 ? 0 : 5, V))) + cursor(mix(150, tx + 22, q), mix(520, ty + 26, q), 1.8)];
    },
    beats: [.2, .4, 1.3], lift: 0,
  },
  cutout: {
    draw: ({come, g, R, M, T, draw, part, soft, on, grey, shadow, L, V, D, WH}, {posts, dates}, t) => {
      const leaf = i => { const back = [D, V, L][i]; return R(116, 404, 128, 128, 4, WH) + R(116, 404, 128, 34, 0, back) + M(180, 427, posts[i], 17, on(back), {a: 'middle', w: 800, fit: 110}) + T(180, 514, dates[i], 80, D, {a: 'middle', w: 900, fit: 112}); };
      const off = a => { const u = part(t, a, .45) ** 3; return `translate(${-70 * u} ${210 * u}) rotate(${-34 * u} 116 404)`; };
      return ['', come(t, 0, 0, 160, R(122, 412, 128, 128, 4, shadow, 'opacity=".25"') + leaf(2) + draw('M128 486C122 440 236 432 238 482C240 532 140 540 130 496', V, 7, soft(part(t, 1.55, .45))) + (t < 1.6 ? g(off(1.15), leaf(1)) : '') + (t < 1.05 ? g(off(.6), leaf(0)) : '') + [140, 164, 196, 220].map(x => R(x - 3, 396, 6, 18, 3, grey(.2))).join(''))];
    },
    beats: [.1, .8, 1.35],
  },
}, {over: true, around: true, lift: 30});
