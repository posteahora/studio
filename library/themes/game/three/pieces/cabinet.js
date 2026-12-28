// A machine of the arcade plays the user's reel, and the camera walks up to its screen. Props: images (one, a picture or a clip), title (on its sign, one to three words), note.
// times: when the camera goes, when the note is said.
import {PI, glide, mix, part, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], title: 'Look at this', note: 'Insert coin'};

export const mount = solid(defaults, {
  beats: [.5, 2.2],
  build(k, p, s) {
    const [shell, trim, dot] = k.toys, W0 = 7; s.ground(-8.2);
    const sign = s.face(W0, 1.9, (W, H) => k.R(0, 0, W, H, k.Y) + k.R(7, 7, W - 14, H - 14, k.N) + k.T(W / 2, H / 2 + (k.pixels && k.look !== 'quest' ? 11 : 13), p.title, k.pixels && k.look !== 'quest' ? 20 : 36, k.Y, {a: 'middle', fit: W - 34})), pads = s.face(W0, 2.6, (W, H) => k.R(0, 0, W, H, shell) + [[120, 30, trim], [152, 24, dot], [184, 30, k.W]].map(([x, y, f]) => k.O(x, y + 3, 14, k.N) + k.O(x, y, 11, f)).join(''));
    const all = s.group(
      s.put(s.box(W0, 5.2, 4.6, [shell, shell, shell, shell, s.face(W0, 5.2, (W, H) => k.R(0, 0, W, H, shell) + k.R(W / 2 - 42, 40, 84, 78, k.N) + k.R(W / 2 - 26, 56, 18, 34, k.H) + k.R(W / 2 + 8, 56, 18, 34, k.H)), shell]), 0, -5.6, 0), s.put(s.box(W0, .6, 6.6, [shell, shell, pads, shell, trim, shell]), 0, -2.7, .8),
      s.put(s.framed(0, 5.6, 7.2, {d: 3.4, rim: .7, colour: k.N}), 0, 1.7, -.5), s.put(s.box(W0, 2, 5, [shell, shell, shell, shell, s.glow(sign), shell]), 0, 7.1, .2), ...[-1, 1].map(x => s.put(s.box(.5, 11.4, 4.6, shell), x * (W0 / 2 + .25), 2.4, .1)));
    const stick = s.group(s.put(s.drum(.12, 1.3, k.W), 0, .65, 0), s.put(s.ball(.42, k.H), 0, 1.4, 0)); s.put(stick, -2.1, -2.4, 2.4); all.add(stick); s.add(all);
    return (t, now) => {
      const q = glide(part(t, .5, 1.7)); all.rotation.y = mix(-.62, 0, glide(part(t, .1, 1.5))); stick.rotation.z = Math.sin(now * 7) * .24 * (now % 1.4 < .7 ? 1 : .2);
      s.look([0, mix(4, 1.9, q), mix(33, 21, q)], [0, mix(-.4, 1.4, q), 0]); return {front: k.tag(p.note, 180, 470, t, 2.2)};
    };
  },
});
