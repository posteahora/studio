// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {glide, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw(k, p, t) {
  const w = k.wrap(p.text, 48, 268, 4), key = p.accent.toLowerCase().split(/\s+/).filter(Boolean); let i = 0; return k.ground(t) + w.rows.map((row, j) => { let x = 28; const y = 160 + j * w.size * 1.12; return row.split(' ').map(s => { const q = soft(part(t, .25 + i++ * .12, .4)), at = x, lit = key.includes(s.toLowerCase().replace(/[.,!?¿¡]/g, '')), l = k.wide(s, w.size); x += k.wide(`${s} `, w.size); return k.g({y: 10 * (1 - q), o: q}, (lit ? k.R(at - 5, y - w.size * .84, (l + 10) * glide(part(t, .9, .4)), w.size * 1.12, k.K) : '') + k.T(at, y, s, w.size, lit && t > 1.05 ? k.G : k.K)); }).join(''); }).join('') + k.shown(t, .5, 0, 0, 408, 360, 232);
}});
