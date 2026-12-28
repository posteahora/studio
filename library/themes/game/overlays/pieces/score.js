// A figure that counts up in the corner, as a game counts its coins. Over the head.
// Props: value ("+38"), label (one or two words).
import {shared} from '../../parts.js';

export const meta = {duration: 3, live: true, over: true, tall: true};
export const defaults = {value: '+38', label: 'clients'};

export const mount = shared(defaults, {draw(k, {value, label}, t) {
  const {plate, prize, T, M, ink, fs, ss, enter, soft, part, range, count, wide, small, pad, g} = k, z = fs(40), b = ss(19), w = Math.min(300, Math.max(wide(value, z), wide(label, b, small)) + 56 + 2 * pad), q = soft(part(t, .3, 1));
  return enter(t, 0, plate(24, 88, w, 82) + g({at: [24 + pad + 18, 129], s: 1 + .18 * Math.max(0, Math.sin(t * 18)) * (q < 1 ? 1 : 0)}, prize(24 + pad + 18, 129, 1.15, t)) + T(24 + pad + 48, 126, count(value, q), z, ink.ink, {fit: w - 60 - pad}) + M(24 + pad + 48, 154, label, b, ink.dim, {fit: w - 60 - pad}), {x: 24 + w / 2, y: 129, far: -1})
    + range(5).map(i => { const u = part(t, .35 + i * .16, .42); return u <= 0 || u >= 1 ? '' : g({x: (230 - i * 30) * (1 - u) ** 2, y: 300 * (1 - u) ** 1.4, o: Math.min(1, 6 * (1 - u) + .4)}, prize(24 + pad + 18, 129, .8, t, i)); }).join('');
}}, {over: true});
