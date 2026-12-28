// Real examples come round the person: videos made, dishes, clients' rooms. "I have made hundreds of these."
// Props: images (four to eight of the user's own). times: when they start to come.
import {film} from '../../film.js';

export const meta = {duration: 3.2, live: true, wraps: true};
export const defaults = {};

const BUBBLES = [[58, 92, 92, 84, 'br', .05], [176, 66, 84, 76, 'bl', .18], [300, 96, 90, 84, 'bl', .3], [40, 216, 84, 88, 'br', .42], [322, 214, 78, 88, 'bl', .54], [34, 340, 72, 76, 'br', .66], [332, 338, 66, 76, 'bl', .78]];
const PRINTS = [[6, 58, -9, 0, .05], [104, 30, 5, 1, .2], [214, 36, -4, 2, .35], [284, 96, 8, 5, .5], [-14, 196, 6, 4, .65], [290, 238, -7, 6, .8]];

export const mount = film(defaults, {
  talk: {
    draw: ({pop, g, bub, within, photo, L, WH}, p, t) => [BUBBLES.map(([x, y, w, h, tail, a], i) => pop(t, a, x, y + h / 2, g(`translate(0 ${3 * Math.sin(t * 2.6 + i)})`, bub(x - w / 2 - 5, y - h / 2 - 5, w + 10, h + 10, i % 3 === 1 ? L : WH, {t: tail, r: 28}) + within(x - w / 2, y - h / 2, w, h, {t: null, r: 24}, photo(i, x - w / 2, y - h / 2, w, h))))).join(''), ''],
    beats: [.05],
  },
  bolt: {
    draw: ({g, G, poly, slanted, photo, land, part, mix, V, L}, p, t) => {
      const N = 7, cards = Array.from({length: N}, (_, i) => {
        const angle = i / N * 6.283 + t * .85, near = Math.sin(angle), u = part(t, .05 + i * .06, .4), size = mix(.62, 1.05, (near + 1) / 2) * Math.max(.001, land(u));
        return {near, s: u <= 0 ? '' : g(`translate(${180 + 178 * Math.cos(angle)} ${392 + 66 * near}) scale(${size})`, G(slanted(-43, -55, 86, 110, 13), near > 0 ? L : V) + poly(slanted(-38, -50, 76, 100, 12), photo(i, -40, -50, 80, 100)))};
      }).sort((a, b) => a.near - b.near);
      return [cards.filter(c => c.near < 0).map(c => c.s).join(''), cards.filter(c => c.near >= 0).map(c => c.s).join('')];
    },
    beats: [.05],
  },
  ui: {
    draw: ({g, R, card, raised, select, cursor, part, soft, glide, mix, grey, D, V, L}, p, t) => {
      const run = t * 92, holes = y => Array.from({length: 16}, (_, i) => R(((i * 26 - run) % 416 + 416) % 416 - 26, y, 12, 7, 2, grey(.55))).join(''), q = glide(part(t, .7, .5));
      return [g(`translate(0 ${-130 * (1 - soft(part(t, 0, .35)))})`, R(0, 56, 360, 100, 0, D) + holes(61) + holes(144) + Array.from({length: 8}, (_, i) => card(i, 170 - run + i * 78, 73, 72, 66, 6)).join('')),
        q <= 0 ? '' : g(`translate(${mix(250, 48, q)} ${mix(74, 420, q)}) scale(${mix(.8, 1, q)})`, raised(card(3, 0, 0, 92, 116, 10, 5, V))) + (q >= 1 ? select(43, 415, 102, 126, L) : '') + cursor(mix(290, 132, q), mix(120, 520, q), 1.7)];
    },
    beats: [0],
  },
  cutout: {
    draw: ({drop, rot, sow, R, photo, tape, shadow, WH}, p, t) => { sow(21); return [PRINTS.map(([x, y, r, i, a]) => drop(t, a, x + 45, y + 55, 14, rot(r, x + 45, y + 55, R(x + 4, y + 7, 90, 112, 0, shadow, 'opacity=".25"') + R(x, y, 90, 112, 0, WH) + photo(i, x + 7, y + 7, 76, 86) + (i % 2 ? tape(x + 45, y + 2, -8) : '')))).join(''), '']; },
    beats: [.05],
  },
}, {over: true, around: true});
