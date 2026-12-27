// A client writes: the question under a post, a booking, a letter. "And the next day they wrote to me."
// Props: question and answer (look talk), titles and notes (two notifications, look ui), count and of (look bolt: "+7",
// two short lines), greeting (look cutout, over the question). times: when the client writes, when the answer or the second one is said.
import {film} from '../../film.js';

export const meta = {duration: 3.2, live: true};
export const defaults = {question: 'How much is it?', answer: 'Sending you the link', titles: ['New order', 'New booking'], notes: ['Ana, 1 min ago', 'Leo, now'], count: '+7', of: ['clients', 'new today'], greeting: 'Hi!'};

export const mount = film(defaults, {
  talk: {
    draw: ({pop, raised, card, bub, T, O, on, L, D, WH}, {question, answer}, t) => pop(t, .05, 40, 470, raised(card(0, 30, 408, 40, 40, 20, 3, WH) + bub(78, 402, 196, 50, WH, {t: 'bl', r: 24}) + T(98, 435, question, 23, D, {w: 600, fit: 158})))
      + (t > .65 && t < 1.2 ? bub(232, 470, 86, 42, L, {t: 'br', r: 21}) + [0, 1, 2].map(i => O(256 + i * 19, 491 - 4 * Math.max(0, Math.sin(t * 12 - i)), 5, on(L))).join('') : '') + pop(t, 1.2, 324, 520, raised(bub(118, 466, 206, 52, L, {t: 'br', r: 25}) + T(221, 500, answer, 23, on(L), {a: 'middle', w: 700, fit: 170}))),
    beats: [.05, 1.2],
  },
  bolt: {
    draw: ({g, G, bolt, T, M, count, on, hi, ink, part, snap, V, L, D}, {count: total, of}, t) => g(`translate(${-340 * (1 - snap(part(t, .1, .3)))} 0)`, G([[0, 424], [322, 408], [300, 456], [330, 450], [296, 516], [0, 516]], V) + G([[0, 424], [92, 419], [74, 466], [96, 462], [66, 516], [0, 516]], D) + bolt(38, 468, 64, ink(L, D))
      + T(108, 482, count(total, .3 + .7 * part(t, .5, 1)), 54, hi(V), {w: 900, of: total, fit: 76}) + M(192, 456, of[0], 19, on(V), {w: 800, fit: 104}) + M(192, 480, of[1], 19, on(V), {w: 600, fit: 100})),
    beats: [.1, .5],
  },
  ui: {
    draw: ({g, raised, R, O, M, T, bolt, on, grey, land, soft, part, V, L, D, WH}, {titles, notes}, t) => titles.map((title, i) => {
      const u = part(t, .05 + i * .75, .42), y = 406 + (i ? 0 : 62 * soft(part(t, .8, .35))), back = i ? L : V;
      return u <= 0 ? '' : g(`translate(0 ${120 * (1 - land(u)) * (i ? -.4 : 1)})`, raised(R(32, y, 296, 56, 17, WH) + R(42, y + 9, 38, 38, 11, back) + bolt(61, y + 28, 27, on(back)) + T(92, y + 26, title, 20, D, {w: 700, fit: 194}) + M(92, y + 45, notes[i], 13, grey(.4), {w: 600, fit: 194}) + O(306, y + 28, 11, V) + M(306, y + 33, 1, 13, on(V), {a: 'middle', w: 800})), Math.min(1, u * 2.1));
    }).join(''),
    beats: [.05, .8],
  },
  cutout: {
    draw: ({come, g, G, R, O, T, M, drop, rot, on, part, glide, snap, mix, shadow, V, V2, V3, L, D, WH}, {greeting, question}, t) => {
      const flap = glide(part(t, .5, .35)), out = snap(part(t, .75, .45)); const [a, b, c] = [[90, 426], [266, 426], 178];
      return come(t, 0, 0, 190, R(96, 434, 176, 106, 3, shadow, 'opacity=".25"') + R(90, 426, 176, 106, 3, V2) + (flap > .5 ? G([a, b, [c, 426 - 62 * (flap * 2 - 1)]], V) : '') + g(`translate(0 ${mix(18, -34, out)})`, R(104, 424, 148, 82, 2, WH) + T(178, 458, greeting, 28, D, {a: 'middle', fit: 130}) + M(178, 480, question, 15, D, {a: 'middle', w: 600, fit: 134}))
        + G([a, [c, 486], b, [266, 532], [90, 532]], V) + (flap <= .5 ? G([a, b, [c, 426 + 66 * (1 - flap * 2)]], V3) : '') + drop(t, 1.25, 262, 524, 14, rot(-8, 262, 524, O(262, 524, 25, WH) + O(262, 524, 21, L) + T(262, 532, 1, 25, on(L), {a: 'middle', w: 900}))));
    },
    beats: [.05, .75], lift: 0,
  },
}, {over: true, lift: 30});
