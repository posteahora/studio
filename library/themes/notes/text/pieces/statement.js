// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {glide, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw(k, p, t) {
  const w = k.wrap(p.text, 48, 256, 4), key = p.accent.toLowerCase().split(/\s+/).filter(Boolean); let i = 0; return k.ground() + w.rows.map((row, j) => { let x = 76; const y = 168 + j * w.size * 1.16; return row.split(' ').map(s => { const q = soft(part(t, .25 + i++ * .12, .5)), at = x, lit = key.includes(s.toLowerCase().replace(/[.,!?¿¡]/g, '')); x += k.wide(`${s} `, w.size); return k.g({y: 12 * (1 - q), o: q}, (lit ? k.hi(at, y, x - at - 14, w.size, glide(part(t, .9, .6))) : '') + k.T(at, y, s, w.size, k.K)); }).join(''); }).join('') + k.in(t, 1, k.taped(110, 440, 210, 240, k.clip(120, 450, 190, 230, k.photo(0, 120, 450, 190, 230))), 1);
}});
