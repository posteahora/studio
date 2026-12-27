// What it was and what it became, in one object low on the chest: a raw take and the edited one, a room, a page.
// Props: images (two of the same thing: before, after), label (what changed, one or two words). times: when each is said.
import {film} from '../../film.js';

export const meta = {duration: 3.2, live: true};
export const defaults = {label: 'edited'};

const OLD = 'style="filter:grayscale(1) brightness(.8) contrast(.75)"', dull = s => `<g ${OLD}>${s}</g>`;

export const mount = film(defaults, {
  talk: {
    draw: ({pop, bub, within, photo, raised, R, T, hi, grey, L, D}, {label}, t) => pop(t, .05, 40, 520, bub(36, 412, 104, 106, grey(.6), {t: 'bl', r: 30}) + within(42, 418, 92, 94, {t: null, r: 25}, dull(photo(0, 42, 418, 92, 94))))
      + pop(t, .75, 320, 520, raised(bub(160, 384, 148, 144, L, {t: 'br', r: 42}) + within(167, 391, 134, 130, {t: null, r: 36}, photo(1, 167, 391, 134, 130))) + pop(t, 1.1, 234, 503, R(178, 490, 112, 26, 12, D) + T(234, 508, label, 16, hi(D), {a: 'middle', w: 700, fit: 98})), .45),
    beats: [.05, .75],
  },
  bolt: {
    draw: ({come, raised, G, poly, slanted, photo, T, draw, pop, bolt, part, snap, on, L, D}, {label}, t) => {
      const [x, y, w, h] = [103, 392, 154, 142], q = snap(part(t, .55, .3)), crack = [[x + w * .62, y - 8], [x + w * .4, y + h * .48], [x + w * .56, y + h * .43], [x + w * .34, y + h + 8]], box = slanted(x, y, w, h, 16);
      return come(t, 0, 0, 190, raised(G(slanted(x - 8, y - 7, w + 16, h + 14, 17), D) + poly(box, dull(photo(0, x, y, w, h)) + (q > 0 ? poly([...crack, [x + w + 20, y + h + 8], [x + w + 20, y - 8]], photo(1, x, y, w, h) + G(slanted(x + w * .5, y + h - 34, w * .47, 24, 6), L) + T(x + w * .735, y + h - 16, label, 15, on(L), {a: 'middle', fit: w * .47 - 18})) : ''))) + draw('M' + crack.map(p => p.join(' ')).join('L'), L, 7, q) + pop(t, .8, x + w - 4, y, bolt(x + w - 6, y + 4, 50, L)));
    },
    beats: [.05, .55],
  },
  ui: {
    draw: ({come, raised, R, O, P, clip, photo, M, cursor, on, part, glide, mix, V, L, WH}, {label}, t) => {
      const [x, y, w, h] = [98, 392, 164, 142], at = x + w * (mix(.15, .8, glide(part(t, .5, .8))) - .3 * glide(part(t, 1.6, .6)));
      return come(t, 0, 0, 170, raised(R(x - 6, y - 6, w + 12, h + 12, 20, WH) + clip(R(x, y, w, h, 14, V), dull(photo(0, x, y, w, h)) + clip(R(x, y, at - x, h, 0, V), photo(1, x, y, w, h) + R(x + 8, y + h - 32, 78, 24, 6, L) + M(x + 47, y + h - 15, label, 13, on(L), {a: 'middle', w: 800, fit: 66}))))
        + R(at - 2.5, y - 6, 5, h + 12, 0, WH) + O(at, y + h / 2, 17, WH) + P(`M${at - 5} ${y + h / 2 - 6}l-6 6l6 6M${at + 5} ${y + h / 2 - 6}l6 6l-6 6`, 'none', `stroke="${V}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"`) + cursor(at + 6, y + h / 2 + 8, 1.5));
    },
    beats: [.05, .5],
  },
  cutout: {
    draw: ({drop, rot, sow, R, T, photo, tape, draw, part, soft, shadow, D, L, WH}, {label}, t) => {
      sow(12); const print = (x, y, w, h, s) => R(x + 4, y + 7, w, h, 0, shadow, 'opacity=".25"') + R(x, y, w, h, 0, WH) + s;
      return drop(t, .05, 92, 462, 14, rot(-7, 92, 462, print(36, 400, 112, 124, dull(photo(0, 43, 407, 98, 98))))) + draw('M156 440C178 404 206 408 222 432M204 430L223 434L226 412', L, 8, soft(part(t, .55, .35))) + drop(t, .9, 264, 470, 14, rot(5, 264, 470, print(206, 400, 122, 136, photo(1, 213, 407, 108, 100) + T(267, 528, label, 18, D, {a: 'middle', w: 700, fit: 104})) + tape(268, 402, -6)));
    },
    beats: [.05, .9],
  },
}, {over: true, lift: 8});
