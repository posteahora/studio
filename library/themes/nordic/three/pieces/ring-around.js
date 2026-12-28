// A ring turns round the speaker with pictures of the user's work on it. Give the entry "behind": "around". Props: images (four or five of the
// user's own).
import {PI, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4.2, live: true, wraps: true, says: true};
export const defaults = {images: []};

export const mount = solid(defaults, {
  build(k, p, s) {
    const R = 5.1, tilt = .3, half = front => { const g = s.group(s.ring(R, front, '#FFFFFF')); g.rotation.x = tilt; g.position.y = -2.3; return front ? g : g; }, far = s.add(half(true)), near = s.front(half(false)), n = Math.min(5, Math.max(3, k.count));
    const cards = k.range(n).map(i => { const a = s.board(1.75, 2.2, .09, s.photo(i, 1.75, 2.2), '#FFFFFF'), b = a.clone(); far.add(a); near.add(b); return [a, b]; });
    return (_, now) => {
      const q = soft(part(now, 0, .8)); s.size(far.children[0], q); s.size(near.children[0], q);
      cards.forEach(([a, b], i) => { const u = now * .75 + i * PI * 2 / n + .4, x = Math.sin(u) * R * q, z = Math.cos(u) * R * q; for (const m of [a, b]) { m.position.set(x, 0, z); m.rotation.set(-tilt, Math.sin(u) * .5, 0); s.size(m, soft(part(now, .2 + i * .08, .6))); } a.visible = z < 0; b.visible = z >= 0; });
    };
  },
}, {around: true});
