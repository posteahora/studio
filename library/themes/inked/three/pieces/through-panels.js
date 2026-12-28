// The camera flies through panels that hang one behind the other, a picture of the user's in each. A full screen.
// Props: images (four to six), title. times: the title.
import {glide, mix, part, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], title: 'One year in pictures'};

export const mount = solid(defaults, {
  beats: [2.2],
  build(k, p, s) {
    const n = 6, spots = [[-2.4, 1.6], [2.5, -.6], [-1.8, -2.6], [2.1, 2.4], [-2.6, 0], [0, .3]], panes = spots.map(([x, y], i) => { const last = i === n - 1, w = last ? 7.6 : 6, h = last ? 9.4 : 5.2, m = s.add(s.box(w, h, .3, [k.K, k.K, k.K, k.K, s.drawnOn(i, w, h, undefined, {m: 8}), k.W])); m.position.set(x, y, last ? -59 : -i * 9); m.rotation.set(0, x > 0 ? -.2 : .2, [-.06, .05, .04, -.05, .03, 0][i]); return m; });
    return (t, now) => {
      const q = part(t, .1, 2.1), z = mix(21, -38.6, glide(q)), i = Math.min(n - 1, Math.max(0, (21 - z) / 9)), a = Math.floor(i), f = i - a, X = mix(spots[a][0], spots[Math.min(n - 1, a + 1)][0], glide(f)), Y = mix(spots[a][1], spots[Math.min(n - 1, a + 1)][1], glide(f));
      panes.forEach((m, j) => { m.visible = m.position.z < z - 1.2; if (j === n - 1) m.rotation.y = Math.sin(now * .8) * .04 + .2 * (1 - q); }); s.look([-X * .5, -Y * .3, z], [0, 0, z - 24]);
      return {back: k.focus(180, 320, 60, 90, 60, k.is(k.W, k.C, k.Y, k.K), t, .02), front: k.slam(t, 2.2, 180, 440, k.tag(180, 412, p.title, 36, {face: k.big, f: k.is(k.Y, k.Y, k.Y, k.P)}))};
    };
  },
});
