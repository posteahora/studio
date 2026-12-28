// The user's pictures go round the speaker at the height of the chest, as things a hero has picked up: they pass behind the back and before it, never before the face.
// Laid over the shot with "behind": "around". Props: images (three to six of the user's own), note.
// times: when the note is said.
import {PI, land, part, range, solid} from '../../solid.js';

export const meta = {duration: 4, wraps: true, over: true, person: true, says: true};
export const defaults = {images: [], note: 'All in one month'};

export const mount = solid(defaults, {
  beats: [1],
  build(k, p, s) {
    const n = Math.min(6, Math.max(3, k.count)), colours = [k.Y, k.H, k.W], both = range(n).map(i => [0, 1].map(front => { const m = s.framed(i % Math.max(1, k.count), 1.9, 2.4, {d: .3, rim: .17, colour: colours[i % 3]}); if (front) s.front(m); else s.add(m); return m; }));
    return (t, now) => {
      both.forEach((pair, i) => { const q = land(part(t, .05 + i * .1, .45)), a = i * 2 * PI / n + now * .95, x = Math.sin(a) * 4.1, z = Math.cos(a) * 3.4, front = z > 0; pair.forEach((m, j) => { m.visible = q > 0 && Boolean(j) === front; m.position.set(x, -4.9 - z * .28 + Math.sin(now * 2 + i) * .08, z); m.rotation.y = Math.sin(a) * .5; m.scale.setScalar(Math.max(.001, q) * .92); }); });
      s.camera.position.set(0, 0, 26.4); return {front: k.tag(p.note, 180, 112, t, 1, {by: k.size * .72})};
    };
  },
}, {around: true});
