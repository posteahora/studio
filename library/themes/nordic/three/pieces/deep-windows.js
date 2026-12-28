// Windows with the user's pictures hang in the air in front of and behind the speaker. Give the entry "behind": "around". Props: images (four to six of
// the user's own).
import {glide, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4.2, live: true, wraps: true, says: true};
export const defaults = {images: []};

export const mount = solid(defaults, {
  build(k, p, s) {
    const all = [[-3.6, 5.6, -3, 2.6, 3.3], [3.5, 6.4, -6, 3, 3.8], [-3.1, -4.1, 3, 1.9, 2.3], [4.5, 1.4, -2, 2.2, 2.8], [3.2, -4.6, 4, 1.8, 2.1], [-4.7, .9, -5, 2.6, 3.2]].slice(0, Math.max(4, k.count)).map(([x, y, z, w, h], i) => { const m = s.board(w, h, .1, s.photo(i, w, h), '#FFFFFF'); (z > 0 ? s.front : s.add)(m); return {m, x, y, z, i}; });
    return (_, now) => { for (const {m, x, y, z, i} of all) { const q = soft(part(now, .15 + i * .1, .8)); m.position.set(x * mix(2.2, 1, q), y + .12 * Math.sin(now * 1.6 + i), z); m.rotation.y = -x * .07 + .08 * Math.sin(now + i); m.visible = q > 0; } s.camera.position.x = mix(-2.4, 2.4, glide(part(now, 0, 3.3))); s.camera.lookAt(0, 0, 0); };
  },
}, {around: true});
