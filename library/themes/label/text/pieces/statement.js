// The main thought, a row at a time, its accent set apart. A full screen.
// Props: images (one), text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {make, part, soft} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {images: [], text: 'Start before you are ready', accent: 'ready'};

export const mount = make({defaults, beats: [.25], draw(k, p, t) {
  const w = k.wrap(k.up(p.text), 60, 252, 4), key = k.up(p.accent).split(/\s+/).filter(Boolean), y0 = 262 - (w.rows.length - 1) * w.size / 2; let i = 0; return k.R(0, 0, 360, 640, k.G) + k.lab(14, 88, 300, 340, k.Q, k.Y) + w.rows.map((row, j) => { const l = k.wideOf(row, w.size); let x = 162 - l / 2; const y = y0 + j * w.size * 1.02 + 18; return row.split(' ').map(s => { const q = soft(part(t, .25 + i++ * .12, .5)), at = x, lit = key.includes(s.replace(/[.,!?¿¡]/g, '')); x += k.wideOf(`${s} `, w.size); return k.T(at, y, s, w.size / 1.16, lit ? k.Y : k.on(k.Q), {o: q}); }).join(''); }).join('') + k.shown(t, .3, 0, 14, 440, 300, 200);
}});
