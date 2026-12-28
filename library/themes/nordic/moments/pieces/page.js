// The shot is the top of a page, which scrolls: pictures, words, a price; the speaker stays in a small window at its corner. For a site, a shop, a guide.
// Props: images (three to five of the user's own), title, note, before (a word), price, end (the last line). times: when it scrolls, when the price is said.
import {HAIR, LARGE, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {images: [], title: 'Three rooms', note: 'and no building work', before: 'from', price: '900 €', end: 'Two weeks'};

export const mount = piece(defaults, {
  draw({paper, me, frame, G, ph, R, T, S, K, shadow, stay, ease, mix}, {title, note, before, price, end}, t, {left}) {
    const u = stay(t, .1, .6, left), q = ease(t, .8, .9), scroll = 386 * q + 360 * ease(t, 2.1, 1.1), win = frame([0, 0, 360, 640], frame([0, 0, 360, 470], [236, 372, 100, 116], q), u);
    return paper() + G({y: mix(170, 0, u) - scroll}, T(24, 552, title, LARGE, K, {fit: 260}) + S(25, 584, note, K) + ph(0, 24, 612, 312, 190) + ph(1, 24, 814, 150, 150) + ph(2, 186, 814, 150, 150) + R(24, 1000, 312, HAIR, K) + S(24, 1048, before, K, 'start', 1, {fit: 110}) + T(284, 1052, price, 50, K, {a: 'end', fit: 150}) + ph(3, 24, 1084, 312, 190) + T(24, 1330, end, LARGE, K, {fit: 260})) + (q > 0 ? shadow(...win, .3 * q * u) : '') + me(...win, u);
  },
  beats: [.8, 2.6],
}, {shot: true, stands: 4.4});
