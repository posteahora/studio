// Cards lie with their backs up and turn over one after the other: what you get. Props: names (three, one or two words each), images (as many of the user's own), title.
// times: when each card is said.
import {PI, glide, land, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], title: 'What you get', names: ['Plan', 'Photos', 'Texts']};
const BEATS = [.7, 1.3, 1.9], PLACE = [[-2.35, 2.1, -.06], [2.35, 1.5, .07], [0, -3.4, -.03]];

export const mount = solid(defaults, {
  beats: BEATS,
  build(k, p, s) {
    s.ground(-9.4); const cards = p.names.slice(0, 3).map((name, i) => {
      const colour = [k.Y, k.H, k.S3][i], w = 3.9, h = 5, front = s.face(w, h, (W, H) => k.R(0, 0, W, H, colour) + k.photo(i % Math.max(1, k.count), 9, 9, W - 18, H - 50) + k.T(W / 2, H - 14, name, k.size * (k.pixels && k.look !== 'quest' ? .56 : .66), k.on(colour), {a: 'middle', fit: W - 20}), true);
      return s.add(s.box(w, h, .3, [colour, colour, colour, colour, s.glow(front), s.face(w, h, (W, H) => k.R(0, 0, W, H, k.N3) + k.R(9, 9, W - 18, H - 18, k.N2) + (k.pixels ? k.star(W / 2, H / 2, 6) : k.gold(W / 2, H / 2, 34)))]));
    });
    return (t, now) => {
      cards.forEach((c, i) => { const come = soft(part(t, .05 + i * .12, .5)), q = glide(part(t, BEATS[i], .5)), [x, y, z] = PLACE[i]; c.position.set(x, mix(-14, y, come) + Math.sin(now * 1.6 + i * 2) * .1, 3 * Math.sin(q * PI)); c.rotation.set(-.08, PI * (1 - q) + .1 * Math.sin(now * 1.1 + i), z); c.scale.setScalar(1 + .1 * Math.sin(part(t, BEATS[i] + .3, .35) * PI)); });
      s.look([0, 1.2, 27], [0, -.5, 0]); return {front: k.title(p.title, t, .1)};
    };
  },
}, {exact: ['names']});
