// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {glide, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw(k, p, t) {
  const w = k.wrap(p.text, 54, 268, 4), key = p.accent.toLowerCase().split(/\s+/).filter(Boolean); let i = 0; return k.R(0, 0, 360, 640, k.G) + k.shown(t, .1, 0, 0, Math.max(300, 160 + w.rows.length * w.size * 1.08), 360, 400) + w.rows.map((row, j) => { let x = 28; const y = 150 + j * w.size * 1.08; return row.split(' ').map(s => { const q = soft(part(t, .25 + i++ * .12, .5)), at = x, lit = key.includes(s.toLowerCase().replace(/[.,!?¿¡]/g, '')); x += k.wide(`${s} `, w.size); return k.g({y: 14 * (1 - q), o: q}, (lit ? k.M : k.T)(at, y, s, w.size, k.K) + (lit ? k.R(at, y + 14, (x - at - 12) * glide(part(t, .9, .6)), 5, k.Q) : '')); }).join(''); }).join('');
}});
