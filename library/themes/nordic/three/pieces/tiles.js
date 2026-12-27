// White tiles turn over in a wave and together make one large picture. For the reveal of a result. Props: images (one of the user's own).
// times: when it is revealed.
import {PI, glide, mix, part, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: []};

export const mount = solid(defaults, {
  beats: [.35],
  build(k, p, s) {
    const X = 6, Y = 9, z = 2.2, all = s.add(s.group()), tiles = k.range(X * Y).map(n => { const i = n % X, j = Math.floor(n / X), m = s.put(s.board(z - .05, z - .05, .22, k.white, k.side, s.face(z, z, W => k.ph(0, -i * W, -j * W, X * W, Y * W))), (i - (X - 1) / 2) * z, ((Y - 1) / 2 - j) * z, 0); all.add(m); return {m, d: Math.hypot(i - 1, j - 7)}; });
    return t => { for (const {m, d} of tiles) { const q = glide(part(t, .35 + d * .16, .7)); m.rotation.y = PI * q; m.position.z = 1.6 * Math.sin(q * PI); } const q = glide(part(t, .6, 2.4)); all.rotation.set(mix(-.95, 0, q), 0, mix(.35, 0, q)); all.scale.setScalar(mix(.72, .92, q)); all.position.y = mix(-1, 0, q); };
  },
});
