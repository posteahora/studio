// The main thought, a row at a time, its accent set apart. A full screen.
// Props: text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {glide, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw(k, p, t) {
  const w = k.wrap(p.text, 47, 300, 4), key = p.accent.toLowerCase().split(/\s+/).filter(Boolean); let i = 0; return k.field() + k.O(180, 640, 176 * glide(part(t, .1, 1.4)), k.Q) + w.rows.map((row, j) => { let x = 30; const y = 158 + j * w.size * 1.14; return row.split(' ').map(s => { const q = soft(part(t, .25 + i++ * .13, .6)), at = x; x += k.wide(`${s} `, w.size); return k.g({y: 10 * (1 - q), o: q}, k.T(at, y, s, w.size, key.includes(s.toLowerCase().replace(/[.,!?¿¡]/g, '')) ? k.K : k.blend(k.K, k.S, .55))); }).join(''); }).join('');
}});
