// Time that shrinks: the old one runs down to the new one. Under the face.
// Props: from, to (short: "3 h", "20 min"), label (may be left out).
import {shared} from '../../parts.js';

export const meta = {duration: 3.4, live: true, over: true, tall: true, says: true};
export const defaults = {from: '3 h', to: '20 min', label: 'per reel'};

export const mount = shared(defaults, {draw(k, {from, to, label}, t) {
  const {plate, badge, gauge, T, M, ink, fs, ss, enter, ease, part, pad, pop, R, shake, g, H} = k, q = ease(t, .8, .6), z = fs(38), gone = part(t, 1.1, .3), x = 24 + pad + 58;
  return enter(t, 0, plate(24, 396, 312, 92) + badge(24 + pad + 22, 442, 22, 'clock') + (gone < 1 ? g({o: 1 - gone, y: 14 * gone, x: shake(t, .8, 5)}, T(x, 440, from, z, ink.dim, {fit: 200})) : '') + (t > 1.3 ? pop(t, 1.3, x + 50, 428, T(x, 440, to, z, ink.hot, {fit: 210})) : '') + gauge(x, 456, label ? 132 : 250 - 2 * pad, 1 - .86 * q, {h: 14, n: 9, colour: q > .7 ? k.Y : H}) + (label ? M(x + 144, 472, label, ss(18), ink.dim, {fit: 106 - 2 * pad + 8}) : ''), {y: 440});
}}, {over: true});
