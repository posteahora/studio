// Something was reached: a sign, a name, a short light. Over the head.
// Props: title (two to four words), label (small, may be left out), sign.
import {shared} from '../../parts.js';

export const meta = {duration: 3, live: true, over: true, tall: true, says: true};
export const defaults = {title: 'First sale', label: 'Done', sign: 'money'};

export const mount = shared(defaults, {draw(k, {title, label, sign}, t) {
  const {plate, badge, T, M, ink, fs, ss, pad, ease, clip, part, R, W, g, land, wide, confetti, Y, small} = k, z = fs(29), w = Math.max(150, Math.min(312, Math.max(wide(title, z), wide(label, ss(16), small)) + 78 + pad)), open = ease(t, .3, .4), now = 62 + (w - 62) * open, x = 180 - now / 2, q = land(part(t, 0, .34)), shine = part(t, .9, .5);
  return confetti(t, .35, 180, 130, 22, .7) + (q > 0 ? g({at: [180, 126], s: q}, plate(x, 92, now, 68) + clip(x + 58, 92, Math.max(0, now - 62), 68, (label ? M(x + 68, 118, label, ss(16), ink.hot, {fit: w - 84}) + T(x + 68, 147, title, z, ink.ink, {fit: w - 84}) : T(x + 68, 126 + z * .36, title, z, ink.ink, {fit: w - 84}))) + badge(x + 33, 126, 19, sign, Y) + (shine > 0 && shine < 1 ? clip(x, 92, now, 68, g({x: (w + 80) * shine, turn: 0}, k.F([[x - 40, 170], [x - 10, 80], [x + 14, 80], [x - 16, 170]], W, {o: .4}))) : '')) : '');
}}, {over: true});
