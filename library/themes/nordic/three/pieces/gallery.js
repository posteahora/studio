// A walk down a white corridor with pictures on both walls, and the last one at its end. Props: images (five to nine of the user's own, the one at the
// end first).
import {PI, glide, mix, part, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: []};

export const mount = solid(defaults, {
  build(k, p, s) {
    const L = 46, still = m => { m.castShadow = false; return s.add(m); }, n = Math.max(1, k.count);
    for (const d of [-1, 1]) { const wall = still(s.put(s.board(L, 13, .2, k.white), d * 6.2, 0, 6 - L / 2)); wall.rotation.y = -d * PI / 2; } still(s.put(s.board(12.4, L, .2, k.side), 0, -5.6, 6 - L / 2)).rotation.x = -PI / 2; still(s.put(s.board(12.4, L, .2, k.edge), 0, 6.5, 6 - L / 2)).rotation.x = PI / 2;
    k.range(8).forEach(i => { const d = i % 2 ? 1 : -1, m = s.add(s.put(s.board(4.4, 5.6, .16, s.photo(n > 1 ? 1 + i % (n - 1) : 0, 4.4, 5.6)), d * 6, .4, -2 - i * 4.1)); m.rotation.y = -d * PI / 2; }); still(s.put(s.board(12.4, 12.2, .2, k.white), 0, .4, 6 - L)); s.add(s.put(s.board(7.4, 9.4, .2, s.photo(0, 7.4, 9.4)), 0, .5, 6.25 - L));
    return (_, now) => { const q = glide(part(now, .1, 2.8)), sway = Math.sin(q * PI * 2) * (1 - q); s.camera.position.set(1.6 * sway, 0, mix(15, -26.6, q)); s.camera.rotation.y = .42 * sway; };
  },
});
