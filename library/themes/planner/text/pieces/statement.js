// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {glide, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw(k, p, t) {
  const w = k.wrap(p.text, 47, 272, 4), key = p.accent.toLowerCase().split(/\s+/).filter(Boolean); let i = 0; return k.ground(t) + w.rows.map((row, j) => { let x = 44; const y = 186 + j * w.size * 1.12; return row.split(' ').map(s => { const q = soft(part(t, .25 + i++ * .12, .5)), at = x, lit = key.includes(s.toLowerCase().replace(/[.,!?¿¡]/g, '')), l = k.wide(s, w.size); x += k.wide(`${s} `, w.size); return k.g({y: 12 * (1 - q), o: q}, (lit ? k.R(at - 6, y - w.size * .84, (l + 12) * glide(part(t, .9, .5)), w.size * 1.12, k.Q, 9) : '') + k.T(at, y, s, w.size, lit ? k.on(k.Q) : k.K)); }).join(''); }).join('') + k.in(t, .9, k.clip(36, 446, 288, 230, k.photo(0, 36, 446, 288, 230), 10), 1);
}});
