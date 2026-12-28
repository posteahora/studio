// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {glide, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw(k, p, t) {
  const w = k.wrap(p.text, 50, 268, 4), key = p.accent.toLowerCase().split(/\s+/).filter(Boolean); let i = 0; return k.R(0, 0, 360, 640, k.K) + k.R(28, 104, 268, 5, k.blend(k.K, k.B, .3)) + k.R(28, 104, 268 * glide(part(t, .2, 1.6)), 5, k.Q) + w.rows.map((row, j) => { let x = 28; const y = 182 + j * w.size * 1.08; return row.split(' ').map(s => { const q = soft(part(t, .25 + i++ * .12, .5)), at = x, lit = key.includes(s.toLowerCase().replace(/[.,!?¿¡]/g, '')); x += k.wide(`${s} `, w.size); return k.g({y: 12 * (1 - q), o: q}, k.T(at, y, s, w.size, lit ? k.Q : k.G)); }).join(''); }).join('') + k.shown(t, .6, 0, 28, 440, 332, 200);
}});
