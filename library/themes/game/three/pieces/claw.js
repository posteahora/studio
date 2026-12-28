// The claw goes down, takes one of the pictures and lifts it. Props: images (three to five of the user's own; the first is taken), title, note.
// times: when it takes the picture, when the note is said.
import {PI, glide, land, mix, part, range, soft, solid} from '../../solid.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {images: [], title: 'Choose one idea', note: 'This one'};
const HEAP = [[0, 0, .1, .1], [-3.2, -.2, -.6, .5], [3.1, -.2, -.5, -.4], [-1.7, -.3, 2.4, -.3], [1.9, -.3, 2.5, .35], [0, 0, -3, .2]];

export const mount = solid(defaults, {
  beats: [1.15, 2.4],
  build(k, p, s) {
    s.ground(-6.6); const n = Math.min(6, Math.max(3, k.count)), colours = k.toys, cubes = range(n).map(i => { const a = 2.7, f = s.photo(i % Math.max(1, k.count), a, a, (W, H) => k.R(0, 0, W, 6, colours[i % 4]) + k.R(0, H - 6, W, 6, colours[i % 4]) + k.R(0, 0, 6, H, colours[i % 4]) + k.R(W - 6, 0, 6, H, colours[i % 4])), m = s.box(a, a, a, [f, f, colours[i % 4], colours[i % 4], f, f]); const [x, , z, turn] = HEAP[i]; m.rotation.y = turn; return s.add(s.put(m, x, -5.2, z)); });
    const rope = s.box(.16, 14, .16, k.W, {edge: .06}), hub = s.drum(.85, .8, k.H), arms = range(4).map(i => { const g = s.group(s.put(s.box(.3, 2.1, .3, k.W), 0, -1, 0), s.put(s.box(.3, 1.4, .3, k.W), -.42, -2.4, 0)); g.children[1].rotation.z = -.75; const h = s.group(g); h.rotation.y = i * PI / 2 + PI / 4; g.position.set(1.15, -.1, 0); h.arm = g; return h; }), claw = s.add(s.group(s.put(rope, 0, 7.4, 0), hub, ...arms));
    return (t, now) => {
      const over = glide(part(t, .05, .5)), down = glide(part(t, .5, .55)), shut = glide(part(t, 1.1, .2)), up = glide(part(t, 1.4, .8)), y = mix(mix(5.6, -2.2, down), 2.8, up); claw.position.set(mix(-3.4, 0, over), y, .1); claw.rotation.z = Math.sin(now * 3) * .03 * (1 - down + up); arms.forEach(h => { h.arm.rotation.z = mix(.42, .06, shut); });
      cubes[0].position.y = up > 0 ? y - 3 : -5.2; cubes[0].rotation.y = .1 + mix(0, -2 * PI, glide(part(t, 1.7, 1.1))) + (t > 2.8 ? Math.sin((now - 2.8) * 1.4) * .12 : 0); s.look([0, 3.2, 26], [0, -.8, 0]); return {front: k.title(p.title, t, .05) + k.tag(p.note, 180, 470, t, 2.4, {by: k.size * .8})};
    };
  },
});
