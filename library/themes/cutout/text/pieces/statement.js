// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {make} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw(k, p, t) {
  const words = p.text.split(' '), keys = p.accent.toLowerCase().split(' '), z = Math.min(46, 46 * 3.4 / Math.max(3.4, words.length / 1.9)), rows = k.wrap(p.text, z, 212, 4).rows, step = z * 1.62, end = 128 + (rows.length - 1) * step; let n = 0; return k.ground(t) + k.in(t, .1, k.held(32, end + 40, 260, 560 - end, k.photo(0, 36, end + 32, 288, 576 - end, 1.05), {i: 1, big: true})) + rows.map((r, j) => { const own = r.split(' '), long = own.reduce((l, w) => l + k.wide(w, z) + 28, -6); let x = 162 - long / 2; return own.map(w => { const l = k.wide(w, z), on = keys.includes(w.toLowerCase().replace(/[.,!?]/g, '')), i = n++, y = 128 + j * step + (i % 2 ? 3 : -3), at = x; x += l + 28; return k.in(t, .25 + i * .14, k.g({at: [at + l / 2 + 11, y], turn: (i % 2 ? 1 : -1) * (1 + i % 3)}, k.slip(at, y - z * .94, l + 22, z * 1.32, {i, on}) + k.T(at + 11, y, w, z, k.inkOf(on), {fit: 300})), i); }).join(''); }).join('');
}});
