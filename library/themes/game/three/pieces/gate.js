// A heavy gate opens and the camera goes through to what is behind. Props: images (one of the user's own), title (over the gate), note (said when it is open).
// times: when it opens, when the note is said.
import {PI, glide, mix, part, range, soft, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], title: 'Behind the scenes', note: 'How we work'};

export const mount = solid(defaults, {
  beats: [.7, 2],
  build(k, p, s) {
    s.ground(-6.4); const stone = k.look === 'platformer' || k.look === 'quest' ? k.Q : k.N3, brick = (w, h) => s.face(w, h, (W, H) => k.R(0, 0, W, H, stone) + range(Math.ceil(H / 24)).map(j => k.R(0, j * 24, W, 2.4, k.N) + range(Math.ceil(W / 46) + 1).map(i => k.R(i * 46 + (j % 2 ? 23 : 0), j * 24, 2.4, 24, k.N)).join('')).join('')), wall = (w, h, d) => s.box(w, h, d, [stone, stone, stone, stone, brick(w, h), stone]);
    s.add(s.put(wall(3, 13, 2.4), -4.7, 0, 0), s.put(wall(3, 13, 2.4), 4.7, 0, 0), s.put(wall(12.4, 2.6, 2.4), 0, 5.4, .05), ...[-5.3, -3.2, 3.2, 5.3].map(x => s.put(s.box(1.2, 1.1, 2.4, stone), x, 7.3, 0)));
    const leaf = d => { const m = s.box(3.1, 10.4, .4, [k.B2, k.B2, k.B2, k.B2, s.face(3.1, 10.4, (W, H) => k.R(0, 0, W, H, k.B) + range(4).map(i => k.R(i * W / 4, 0, 3, H, k.B2)).join('') + k.R(0, 60, W, 15, k.Y2) + k.R(0, H - 80, W, 15, k.Y2) + k.O(d < 0 ? W - 17 : 17, H * .52, 9, k.N) + k.O(d < 0 ? W - 17 : 17, H * .52, 6, k.Y)), k.B2]); m.position.x = -d * 1.55; return s.add(s.put(s.group(m), d * 3.15, -1.2, 0)); }, doors = [leaf(-1), leaf(1)], room = s.add(s.put(s.framed(0, 9, 12, {d: .3, rim: .3, colour: k.W}), 0, .6, -9));
    return (t, now) => {
      const q = glide(part(t, .7, .9)), go = glide(part(t, .95, 1.5)); doors[0].rotation.y = -1.75 * q; doors[1].rotation.y = 1.75 * q; const jolt = part(t, .45, .2); s.look([0, mix(1.2, .8, go), mix(29, 10.5, go)], [Math.sin(jolt * 20) * .1 * (1 - jolt) * (jolt > 0 ? 1 : 0), mix(.2, .6, go), -9]);
      return {front: k.g({at: [180, 122], o: 1 - part(t, 1.15, .25)}, k.title(p.title, t, .05)) + k.tag(p.note, 180, 470, t, 2, {by: k.size * .75})};
    };
  },
});
