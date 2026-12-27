// A wall of windows builds up and one of them comes forward: "out of all of these, this one". Props: images (six or more of the user's own, the one
// that comes forward first). times: when that one is said.
import {glide, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: []};

export const mount = solid(defaults, {
  beats: [1.7],
  build(k, p, s) {
    const n = Math.max(1, k.count), all = k.range(20).map(i => { const r = Math.floor(i / 4), c = i % 4, m = s.add(s.put(s.board(2.55, 3.7, 1.1, s.photo(i === 5 ? 0 : n > 1 ? 1 + (i + r) % (n - 1) : 0, 2.55, 3.7), k.side), -4.05 + c * 2.7, 7.7 - r * 3.85, 0)); return {m, d: Math.hypot(c - 1.5, r - 2)}; }), one = all[5].m;
    return (t, now) => {
      for (const {m, d} of all) m.position.z = mix(-14, 0, soft(part(now, d * .12, .7))) + .55 * Math.sin(now * 2 - d * 1.3) * (1 - part(now, 1.3, .5));
      const q = glide(part(t, 1.5, .9)); s.put(one, mix(-1.35, 0, q), mix(3.85, .8, q), mix(one.position.z, 7, q)); one.scale.setScalar(1 + .5 * q); s.camera.position.set(mix(-7, 2.5, glide(part(now, 0, 3))), mix(3, 0, part(now, 0, 3)), 26); s.camera.lookAt(0, .2, 0);
    };
  },
});
