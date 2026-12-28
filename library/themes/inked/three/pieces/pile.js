// Issues fall on a pile, one for each thing done; the figure lands on top. A full screen.
// Props: images (the covers), value, label. times: the figure.
import {mix, part, range, solid} from '../../solid.js';

export const meta = {duration: 3.8, opens: true, says: true};
export const defaults = {images: [], value: '48', label: 'videos in a year'};

export const mount = solid(defaults, {
  beats: [1.7],
  build(k, p, s) {
    s.ground(-7.4); const n = 11, books = range(n).map(i => { const f = k.toys[i % 4], w = 5, h = 6.6; return s.add(s.box(w, .62, h, [f, f, i > n - 3 ? s.drawnOn(i, w, h, undefined, {m: 7}) : f, f, k.W, k.W])); });
    return (t, now) => {
      books.forEach((b, i) => { const q = part(t, .05 + i * .13, .3); b.visible = q > 0; b.position.set((k.hash(i + 2) - .5) * .9, mix(12, -7 + i * .68, q * q), 0); b.rotation.y = (k.hash(i * 5 + 1) - .5) * .7 - .3; });
      s.look([4.5, 9.4, 23], [0, -2.2, 0]); return {front: k.g(k.quake(t, 1.9), k.slam(t, 1.7, 180, 150, k.g({x: 180, y: 176, turn: k.is(-6, 0, -3, -7)}, k.shout(0, 0, p.value, 118, k.Y, {a: 'middle', fit: 280})))) + k.slam(t, 2.1, 180, 222, k.tag(180, 206, p.label, 26))};
    };
  },
});
