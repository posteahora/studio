// Who is speaking: the name and what they do, as a hero's card. Under the face.
// Props: name, role, sign.
import {shared} from '../../parts.js';

export const meta = {duration: 3.4, live: true, over: true, tall: true, says: true};
export const defaults = {name: 'Vera Soto', role: 'ceramics teacher', sign: 'star'};

export const mount = shared(defaults, {draw(k, {name, role, sign}, t) {
  const {plate, badge, T, M, ink, fs, ss, clip, ease, enter, pad, wide, small, is, pop} = k, z = fs(33), b = ss(20), w = Math.min(312, Math.max(wide(name, z), wide(role, b, small)) + 70 + pad + 8), q = ease(t, .1, .45), y = 412;
  return enter(t, 0, plate(24, y, 62 + (w - 62) * q, 74) + clip(24, y, 62 + (w - 62) * q, 74, T(24 + 70, y + 37, name, z, ink.ink, {fit: w - 70 - pad}) + M(24 + 70, y + 61, role, b, ink.hot, {fit: w - 70 - pad})), {x: 24 + w / 2, y: y + 37}) + pop(t, .15, 58, y + 37, badge(58, y + 37, 20, sign));
}}, {over: true});
