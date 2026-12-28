// First, second and third place with the user's pictures on them. A full screen.
// Props: images (three), title, names (three, best first). times: third, second, first.
import {land, mix, part, solid} from '../../solid.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {images: [], title: 'My three favourites', names: ['Reels', 'Mail', 'Posters']};

export const mount = solid(defaults, {
  beats: [.4, 1.1, 1.8],
  build(k, p, s) {
    s.ground(-7.2); const X = [0, -3.4, 3.4], H = [4.8, 3.2, 2.1], tops = k.black ? [k.P, k.W, k.W] : [k.Y, k.W, k.toys[1] === k.W ? k.C : k.toys[1]], stands = X.map((x, i) => { const f = tops[i]; const m = s.add(s.box(3.2, H[i], 3, [f, f, f, f, s.face(3.2, H[i], (W, h) => k.R(0, 0, W, h, f) + k.T(W / 2, Math.min(h * .5, 62) + k.mid(56), i + 1, 56, k.on(f), {a: 'middle'})), f])); return m; }), cards = X.map((x, i) => s.add(s.box(3.1, 3.7, .3, [k.W, k.W, k.W, k.W, s.drawnOn(i, 3.1, 3.7, undefined, {m: 7}), k.W])));
    return (t, now) => {
      X.forEach((x, i) => { const a = 1.8 - i * .7, q = land(part(t, a, .4)), e = land(part(t, a + .25, .4)); stands[i].visible = q > 0; stands[i].scale.y = Math.max(.001, q); stands[i].position.set(x, -7.2 + H[i] * q / 2, i ? 0 : .4); cards[i].visible = e > 0; cards[i].position.set(x, mix(12, -7.2 + H[i] + 1.95, e), i ? 0 : .4); cards[i].rotation.set(-.03, Math.sin(now + i * 2) * .14, [0, .05, -.05][i]); });
      s.look([0, 2.6, 27], [0, -1.7, 0]); return {front: k.head(p.title, t) + X.map((x, i) => { const [px, py] = s.at(x, -7.2, 1.8); return k.slam(t, 2.2 - i * .7, px, py, k.tag(px, py - 12, p.names[i] ?? '', 20, {room: 108, turn: 0})); }).join('')};
    };
  },
}, {exact: ['names']});
