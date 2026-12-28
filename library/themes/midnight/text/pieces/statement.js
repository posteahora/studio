// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {make, part, soft} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw: {fog(k, p, t) {
  const s = p.text.toUpperCase(), w = k.wrap(s, 58, 264, 4), z = w.size, y0 = 250 - (w.rows.length - 1) * z * .6, keys = p.accent.toUpperCase().split(' '); return k.wood([180, 250, 172]) + k.R(0, 0, 360, 640, k.G, 0, .56) + k.drift(t, 460) + w.rows.map((r, i) => k.risen(162, y0 + i * z * 1.24, r, z, r.split(' ').some(x => keys.includes(x)) && r.split(' ').length <= keys.length ? k.second : k.K, part(t, .2 + i * .35, 1.2))).join('') + k.R(162 - 40 * part(t, 1.4, .6), y0 + w.rows.length * z * 1.24 - 26, 80 * part(t, 1.4, .6), 1.4, k.second);
}, footage(k, p, t) {
  const s = p.text.toUpperCase(), deep = k.deep(s, 66, 264, 4, .84), end = 156 + deep; return k.photo(0, 0, 0, 360, 640, 1.08 - .08 * soft(part(t, 0, 3))) + k.R(0, 0, 360, 640, '#000000', 0, .42) + k.finder(t) + k.phrase(t, p.text, {accent: p.accent, x: 32, y: 488 - deep, size: 66, room: 264, lead: .84, step: .18, up: s => s.toUpperCase(), key: (x, y, s, z, w, q) => k.R(x - 4, y - z * .62, (w + 6) * q, z * .72, k.Q) + k.T(x, y, s, z, q > .5 ? k.on(k.Q) : k.K)});
}, clues(k, p, t) {
  const deep = k.deep(p.text, 54, 264, 4), h = deep + 92, y = 92; return k.ground(t) + k.in(t, .5, k.held(48, y + h + 16, 250, 462 - h, k.photo(0, 40, y + h + 8, 266, 478 - h, 1.05), {i: 1, big: true, turn: 2.2})) + k.tie([180, y + 7], [173, y + h + 21], part(t, 1, .4)) + k.in(t, 0, k.note(22, y, 280, h, 2, -1)) + k.pin(180, y + 7) + k.phrase(t, p.text, {accent: p.accent, x: 162, y: y + 60, size: 54, room: 264, a: 'middle', word: (x, y, s, z) => k.T(x, y, s, z, k.N), key: (x, y, s, z, w, q) => k.T(x, y, s, z, k.Q) + k.wavy(x, y + 8, w, k.Q, q, 3.4)});
}}});
