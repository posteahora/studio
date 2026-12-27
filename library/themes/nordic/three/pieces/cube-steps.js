// A block turns a quarter with every step, a picture and a name on each side. Props: images (four of the user's own), names (four, one word each).
// times: when the second, third and fourth are said.
import {PI, glide, part, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], names: ['Design', 'Build', 'Show', 'Rest']};

export const mount = solid(defaults, {
  beats: [.85, 1.65, 2.45],
  build(k, p, s) {
    const w = 7.2, side = i => s.photo(i, w, 9.6, (W, H) => k.R(0, H - 63, W, 63, k.N) + k.T(13, H - 20, String(i + 1), 43, k.K, {fit: 0}) + k.T(50, H - 22, p.names[i], 24, k.K, {fit: W - 64})), m = s.add(s.block(w, 9.6, w, [side(1), side(3), k.N, k.N, side(0), side(2)])); s.floor(-4.9, .24);
    return (t, now) => { const q = [.55, 1.35, 2.15].reduce((sum, a) => sum + glide(part(t, a, .6)), 0); m.rotation.y = -q * PI / 2 + .12; s.put(m, 0, .1, -3.6 - 1.4 * Math.sin(q % 1 * PI)); s.camera.position.set(0, 1.2, 26); s.camera.lookAt(0, 0, -1); };
  },
});
