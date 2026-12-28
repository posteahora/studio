// A block with a picture on every side spins, is hit from below and stops at the right one. Props: images (two to four of the user's own; the first is the answer), title, note.
// times: when it is hit, when the note is said.
import {PI, land, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 3.8, opens: true, says: true};
export const defaults = {images: [], title: 'What do I post today?', note: 'Before and after'};

export const mount = solid(defaults, {
  beats: [1.1, 1.9],
  build(k, p, s) {
    s.ground(-7); const a = 5.2, side = i => s.photo(i % Math.max(1, k.count), a, a, (W, H) => [k.Y].map(f => k.R(0, 0, W, 11, f) + k.R(0, H - 11, W, 11, f) + k.R(0, 0, 11, H, f) + k.R(W - 11, 0, 11, H, f) + [[14, 14], [W - 20, 14], [14, H - 20], [W - 20, H - 20]].map(([x, y]) => k.R(x - 10, y - 10, 6, 6, k.Y2)).join('')).join('')), block = s.add(s.box(a, a, a, [side(1), side(3), k.Y, k.Y2, side(0), side(2)])), coin = s.add(s.coin(1, .34)); coin.rotation.x = PI / 2;
    return (t, now) => {
      const slow = 1 - (1 - part(t, 0, 1.1)) ** 2, hit = part(t, 1.1, .34), up = Math.sin(hit * PI); block.rotation.y = -6.5 * PI * (1 - slow) + (t > 1.5 ? Math.sin((now - 1.5) * 1.4) * .16 : 0); block.rotation.x = .1; block.position.set(0, -.6 + 1.5 * up, 0);
      const f = part(t, 1.16, .8); coin.visible = f > 0 && f < 1; coin.position.set(0, 2.6 + 6.4 * Math.sin(f * PI * .62), 0); coin.rotation.z = now * 14; s.look([0, 2.2, 26], [0, -.9, 0]); return {front: k.title(p.title, t, .05) + k.tag(p.note, 180, 470, t, 1.9)};
    };
  },
});
