// What to do now: the link in the profile, a word in the comments, a download. One ask, at the end.
// Props: say ("Link in my bio", looks bolt and cutout), word and hint (look talk: the word to write and the field's name),
// button (look ui). times: when the ask is said, when its action is.
import {film} from '../../film.js';

export const meta = {duration: 3.2, live: true};
export const defaults = {say: 'Link in my bio', word: 'VIDEO', hint: 'Comment…', button: 'Download'};

export const mount = film(defaults, {
  talk: {
    draw: ({come, pop, raised, g, R, O, P, T, bub, typed, on, grey, part, soft, V, L, D, WH}, {word, hint}, t) => {
      const sent = soft(part(t, 1.35, .3)), s = typed(word, t, .45, .6);
      return (sent >= 1 ? '' : g(`translate(0 ${40 * sent})`, come(t, 0, 0, 120, raised(R(34, 468, 292, 54, 27, WH) + (s ? T(58, 504, s, 28, D, {of: word, fit: 200}) : T(58, 503, hint, 22, grey(.5), {w: 500, fit: 200})) + O(298, 495, 21 - 3 * Math.sin(part(t, 1.2, .15) * 3.14), V) + P('M298 505V487M290 494L298 486L306 494', 'none', `stroke="${on(V)}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`))), 1 - sent)) + (t > 1.35 ? pop(t, 1.35, 316, 520, raised(bub(150, 430, 176, 80, L, {t: 'br', r: 36}) + T(238, 485, word, 42, on(L), {a: 'middle', w: 900, fit: 144}))) : '');
    },
    beats: [.05, .45],
  },
  bolt: {
    draw: ({come, G, T, on, V, L}, {say}, t) => come(t, 0, 0, -120, G([[52, 404], [322, 394], [306, 454], [36, 464]], V) + T(180, 441, say, 32, on(V), {a: 'middle', fit: 232})) + (t < .4 ? '' : [0, 1, 2].map(i => G([[136, 474 + i * 22], [180, 492 + i * 22], [224, 474 + i * 22], [224, 488 + i * 22], [180, 506 + i * 22], [136, 488 + i * 22]], L, `opacity="${(.5 + .5 * Math.max(0, Math.sin(((t * 1.5 - i * .22) % 1 + 1) % 1 * 6.28))).toFixed(2)}"`)).join('')),
    beats: [.05, .4],
  },
  ui: {
    draw: ({come, raised, g, R, O, P, T, cursor, on, hi, part, glide, mix, V, V2, L}, {button}, t) => {
      const press = 9 * Math.sin(part(t, 1.1, .25) * 3.14), near = glide(part(t, .4, .6)), ring = part(t, 1.25, .5);
      return come(t, 0, 0, 150, raised(R(48, 428, 264, 84, 26, V2) + R(48, 418 + press, 264, 84, 26, V)) + g(`translate(92 ${460 + press}) rotate(-45) scale(1.05)`, P('M-4 -8H-12a8 8 0 0 0 0 16H-4M4 -8H12a8 8 0 0 1 0 16H4M-8 0H8', 'none', `stroke="${hi(V)}" stroke-width="5" stroke-linecap="round"`)) + T(212, 472 + press, button, 37, on(V), {a: 'middle', fit: 174}))
        + (ring > 0 && ring < 1 ? O(262, 476, 20 + 70 * ring, 'none', `stroke="${L}" stroke-width="6" opacity="${1 - ring}"`) : '') + cursor(mix(330, 254, near), mix(600, 470, near) + press, 2.2);
    },
    beats: [.05, 1.1],
  },
  cutout: {
    draw: ({drop, rot, raised, sow, torn, T, draw, on, part, soft, V, L, WH}, {say}, t) => { sow(90); const way = 'M108 480C96 536 150 556 178 520C196 494 160 480 156 512C152 552 210 562 250 528M222 524L254 524L250 556', q = soft(part(t, .5, .6)); return drop(t, .05, 180, 432, 14, rot(-3, 180, 432, raised(torn(44, 402, 272, 62, L)) + T(180, 446, say, 34, on(L), {a: 'middle', fit: 240}))) + draw(way, WH, 17, q) + draw(way, V, 9, q); },
    beats: [.05, .5],
  },
}, {over: true, lift: 30});
