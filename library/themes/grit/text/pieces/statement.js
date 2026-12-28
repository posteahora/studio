// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {make} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw(k, p, t) {
  const w = k.wrap(p.text, 50, 282, 4), keys = p.accent.toLowerCase(), z = w.size, step = z * 1.34, y0 = 150, end = y0 + (w.rows.length - 1) * step; return k.ground(t) + k.in(t, .1, k.held(30, end + 40, 300, 566 - end, k.photo(0, 22, end + 32, 316, 582 - end, 1.05), {i: 1, big: true})) + w.rows.map((r, i) => k.in(t, .25 + i * .3, k.strip ? k.strip(180, y0 + i * step, r, z, k.K, {a: 'middle', i: r.toLowerCase().includes(keys) ? (k.TAPES ? 2 : 1) : (k.TAPES ? i % 2 : 0)}) : k.poster(180 - k.wide(r, z) / 2 - 14, y0 + i * step - z * .92, k.wide(r, z) + 28, z * 1.2, r.toLowerCase().includes(keys) ? k.Q : k.light, i, i % 2 ? 1 : -1.2) + k.T(180, y0 + i * step, r, z, r.toLowerCase().includes(keys) ? k.on(k.Q) : k.N, {a: 'middle', fit: 300}), i)).join('');
}});
