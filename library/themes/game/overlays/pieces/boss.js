// The problem as an opponent: its strength falls while the speaker answers it. Over the head.
// Props: name (the problem, two to four words), left (how much is left at the end, 0 to 1). times: every blow.
import {shared} from '../../parts.js';

export const meta = {duration: 3.8, live: true, over: true, tall: true, says: true};
export const defaults = {name: 'Fear of the camera', left: 0};

export const mount = shared(defaults, {beats: [.9, 1.6, 2.3], draw(k, {name, left}, t) {
  const {plate, gauge, M, ink, ss, enter, H, shake, g, part, soft, range, confetti, clamp, pad, icon, X, fs, W, Y, pop, is, note} = k, hits = [.9, 1.6, 2.3], end = clamp(Number(left) || 0), v = 1 - (1 - end) * hits.reduce((n, a) => n + soft(part(t, a, .3)), 0) / 3, z = ss(21), dead = end <= 0 && t > 2.5;
  return g({x: hits.reduce((n, a) => n + shake(t, a, 6), 0)}, enter(t, 0, plate(24, 88, 312, 72) + M(24 + pad, 114, name, z, dead ? ink.dim : ink.ink, {fit: 230}) + icon(dead ? 'check' : 'heart', 336 - pad - 10, 108, 22, dead ? ink.hot : H) + gauge(24 + pad, 128, 312 - 2 * pad, v, {n: 12, colour: H}), {y: 124, far: -1})) + hits.map((a, i) => { const q = part(t, a, .5); return q > 0 && q < 1 ? g({at: [96 + i * 84, 190], y: -22 * soft(q), o: 1 - q ** 3}, note(96 + i * 84, 196, ['-1', '-1', '-1'][i], 28, Y, {a: 'middle', fit: 90})) : ''; }).join('') + (end <= 0 ? confetti(t, 2.5, 180, 130, 26) : '');
}}, {over: true});
