// Where it is: a small round map with the mark, and the address. Over the head or under the face.
// Props: name, address, top (true: over the head).
import {shared} from '../../parts.js';

export const meta = {duration: 3.4, live: true, over: true, tall: true, says: true};
export const defaults = {name: 'Studio Norte', address: 'Calle Belgrano, 214', top: false};

export const mount = shared(defaults, {draw(k, {name, address, top}, t) {
  const {plate, M, T, ink, fs, ss, enter, pad, round, clip, streets, parchment, g, D, Y, B, pin, pop, R, N, W, O, look, tree, part, is, sprite, drop} = k, y = top ? 88 : 398, cx = 24 + 48, cy = y + 45, path = [[-80, 60], [-20, 44], [-6, 6], [0, 0]], ground = look === 'quest' || look === 'platformer' ? R(cx - 60, cy - 60, 120, 120, look === 'quest' ? k.L : k.G) + tree(cx - 24, cy - 18, 2.4) + tree(cx + 26, cy + 20, 2.4) : g({x: cx - 60, y: cy - 90, s: .34}, streets()), square = look !== 'mobile' && look !== 'world';
  const map = ground + D(path.map(([a, b]) => [cx + a, cy + b]), look === 'quest' || look === 'platformer' ? B : Y, 6, k.ease(t, .3, .7), look === 'quest' ? {dash: [7, 7]} : {});
  return enter(t, 0, plate(24, y, 312, 90) + (square ? clip(cx - 34, cy - 33, 68, 66, map) : round(cx, cy, 34, map) + O(cx, cy, 34, null, {stroke: N, sw: 3})) + T(122, y + 42, name, fs(27), ink.ink, {fit: 206 - pad + 8}) + M(122, y + 68, address, ss(18), ink.dim, {fit: 206 - pad + 8}), {y: y + 45}) + drop(t, .75, pin(cx, cy + 4, .95), {far: 90, d: .34});
}}, {over: true});
