// The user's pictures go round the speaker at the height of the chest: behind the back and before it, never before the face. Laid over the shot with "behind": "around".
// Props: images (three to six), note. times: the note.
import {PI, land, part, range, solid} from '../../solid.js';

export const meta = {duration: 4, wraps: true, over: true, person: true, says: true};
export const defaults = {images: [], note: 'All in one month'};

export const mount = solid(defaults, {
  beats: [1],
  build(k, p, s) {
    const n = Math.min(6, Math.max(3, k.count)), both = range(n).map(i => [0, 1].map(front => { const m = s.box(2.3, 2.8, .26, [k.W, k.W, k.W, k.W, s.drawnOn(i, 2.3, 2.8, undefined, {m: 6}), k.toys[i % 2]]); if (front) s.front(m); else s.add(m); return m; }));
    return (t, now) => {
      both.forEach((pair, i) => { const q = land(part(t, .05 + i * .1, .45)), a = i * 2 * PI / n + now * .95, x = Math.sin(a) * 4.1, z = Math.cos(a) * 3.4, front = z > 0; pair.forEach((m, j) => { m.visible = q > 0 && Boolean(j) === front; m.position.set(x, -4.9 - z * .28 + Math.sin(now * 2 + i) * .08, z); m.rotation.y = Math.sin(a) * .5; m.scale.setScalar(Math.max(.001, q) * .92); }); });
      s.camera.position.set(0, 0, 26.4); return {front: k.slam(t, 1, 180, 128, k.tag(180, 104, p.note, 29, {face: k.big, f: k.is(k.Y, k.W, k.W, k.W)}))};
    };
  },
}, {around: true});
