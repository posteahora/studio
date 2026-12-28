// The title of the video with the speaker large beside it, as on a cover. A full screen.
// Props: title (two to four words), second (the second row, may be left out). times: when the title is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, says: true, shot: true, person: true};
export const defaults = {title: 'Three mistakes', second: 'in every sale'};

export const mount = make({defaults, beats: [.3], options: {shot: true}, draw: {atelier(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(t, 216, q) + k.title(Math.max(0, t - .3), `${p.title} ${p.second}`, {size: 46, y: 92});
}, issue(k, p, t) {
  const q = glide(part(t, 0, .7)), [dy, s] = k.stoodAt(186, q, 500), z = Math.min(150, 150 * 320 / Math.max(1, k.wideOf(p.title.toUpperCase(), 150))); return k.live() + k.g({o: q}, k.plain()) + k.in(t, .2, k.T(180, 92 + z * .8, p.title.toUpperCase(), z, k.K, {a: 'middle', fit: 324})) + k.contour(k.W, 3.6, 0, dy, s) + k.person(0, dy, s) + k.in(t, .6, k.strip(20, 432, Math.min(320, k.wideOf(p.second.toUpperCase(), 44) + 26), 56) + k.T(33, 476, p.second.toUpperCase(), 44, k.W, {fit: 294}), 1) + k.in(t, .9, k.barcode(278, 560), 2);
}, vitrine(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.live() + k.stands(t, 216, q) + k.title(Math.max(0, t - .3), `${p.title} ${p.second}`, {size: 39, y: 98});
}}});
