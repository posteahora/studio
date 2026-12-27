// One video goes out to every network. The signs are plain drawings, not the networks' logos.
// Props: images (one, the video's frame). times: when the video and when the networks are said.
import {film} from '../../film.js';

export const meta = {duration: 3.2, live: true, wraps: true};
export const defaults = {};

export const mount = film(defaults, {
  talk: {
    draw: ({pop, raised, bub, within, photo, play, net, g, on, part, soft, mix, V, L, D, WH}, p, t) => [[62, 300, 44, 324].map((x, i) => {
      const u = part(t, .25 + i * .2, 1.1), q = soft(u), back = [V, L, WH, D][i], y = mix(430, [118, 92, 262, 200][i], q);
      return u <= 0 ? '' : g(`translate(${mix(180, x, q)} ${y + 3 * Math.sin(t * 3 + i)}) scale(${mix(.4, 1, q)})`, bub(-34, -32, 68, 62, back, {t: i % 2 ? 'bl' : 'br', r: 26}) + net(i, 0, -1, .95, back === WH ? V : on(back), back));
    }).join(''), pop(t, .02, 120, 520, raised(bub(122, 398, 116, 126, WH, {t: 'bl', r: 36}) + within(129, 405, 102, 112, {t: null, r: 30}, photo(0, 129, 405, 102, 112)) + play(222, 502, 14, V, on(V))))],
    beats: [.02, .25],
  },
  bolt: {
    draw: ({come, raised, G, poly, slanted, photo, play, net, draw, pop, on, hi, ink, part, soft, V, L, D}, p, t) => [[[44, 120], [316, 104], [40, 330], [324, 214]].map(([x, y], i) => { const back = i % 2 ? V : D; return draw(`M180 432L${x} ${y}`, L, 8, soft(part(t, .35 + i * .12, .25))) + pop(t, .52 + i * .12, x, y, G(slanted(x - 32, y - 32, 64, 64, 12), back) + net(i, x, y, .95, on(back), back), .3); }).join(''),
      come(t, 0, 0, 170, raised(G(slanted(126, 406, 108, 128, 15), L) + poly(slanted(132, 413, 96, 114, 14), photo(0, 130, 411, 100, 118)) + play(208, 508, 14, D, ink(L, D))))],
    beats: [.05, .35],
  },
  ui: {
    draw: ({come, raised, R, O, net, cursor, part, soft, grey, ink, V, L, D, W, WH}, p, t) => ['', come(t, 0, 0, 150, raised(R(36, 404, 288, 128, 24, WH) + [0, 1, 2, 3].map(i => {
      const x = 72 + i * 72, q = soft(part(t, .5 + i * .26, .2)); return net(i, x, 440, .95, q > .5 ? ink(V, WH) : grey(.55), WH) + R(x - 24, 474, 48, 30, 15, q > .5 ? L : grey(.85)) + O(x - 9 + 18 * q, 489, 11, q > .5 ? ink(D, L) : W);
    }).join('')) + cursor(70 + 72 * Math.min(3, Math.max(0, (t - .45) / .26)), 492, 1.8))],
    beats: [.05, .5],
  },
  cutout: {
    draw: ({come, raised, sow, torn, card, R, O, net, drop, rot, on, grey, shadow, V, L, D, WH}, p, t) => { sow(5); return ['', come(t, 0, -200, 0, raised(torn(50, 436, 260, 76, D), .1) + card(0, 62, 446, 56, 56, 4) + R(130, 456, 162, 8, 4, grey(.25)) + R(130, 474, 110, 8, 4, grey(.25)))
      + [[150, 418, -10, V], [214, 408, 6, L], [272, 424, -5, D], [316, 492, 12, V]].map(([x, y, r, back], i) => drop(t, .45 + i * .2, x, y, 14, rot(r, x, y, O(x + 3, y + 5, 31, shadow, 'opacity=".25"') + O(x, y, 31, WH) + O(x, y, 26, back) + net(i, x, y, .72, on(back), back)))).join('')]; },
    beats: [.05, .45],
  },
}, {over: true, around: true, lift: 30});
