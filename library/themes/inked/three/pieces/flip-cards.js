// Cards lie with their backs up and turn over one after the other: what you get. A full screen.
// Props: images, title, names (three, one or two words each). times: each card.
import {PI, glide, land, mix, part, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], title: 'What you get', names: ['Plan', 'Photos', 'Texts']};
const PLACE = [[-2.35, 1.9, -.06], [2.35, 1.4, .07], [0, -3.5, -.03]];

export const mount = solid(defaults, {
  beats: [.7, 1.3, 1.9],
  build(k, p, s) {
    const cards = p.names.slice(0, 3).map((name, i) => { const f = k.toys[i], w = 4, h = 5; return s.add(s.box(w, h, .3, [f, f, f, f, s.drawnOn(i, w, h, (W, H) => k.R(0, H - 40, W, 40, f) + k.line([[0, H - 40], [W, H - 40]], k.K, 4) + k.T(W / 2, H - 20 + k.mid(25), k.caps(name), 25, k.on(f), {a: 'middle', fit: W - 14})), s.printed(w, h, (W, H) => k.R(0, 0, W, H, k.is(k.D, k.D, k.W, k.K)) + k.fan(W / 2, H / 2, 11, k.is(k.C, k.C, k.Y, k.W)) + k.burst(W / 2, H / 2, 40, 40, k.black ? k.P : k.Y, {n: 13, drop: 3}) + k.T(W / 2, H / 2 + k.mid(44), '?', 44, k.on(k.black ? k.P : k.Y), {a: 'middle', fit: 60}))])); });
    return (t, now) => {
      cards.forEach((c, i) => { const come = land(part(t, .05 + i * .12, .4)), q = glide(part(t, .7 + i * .6, .45)), [x, y, z] = PLACE[i]; c.position.set(x, mix(-14, y, come) + Math.sin(now * 1.6 + i * 2) * .1, 3 * Math.sin(q * PI)); c.rotation.set(-.08, PI * (1 - q) + .12 * Math.sin(now * 1.1 + i), z); c.scale.setScalar(1 + .1 * Math.sin(part(t, 1 + i * .6, .35) * PI)); });
      s.look([0, 1.2, 27], [0, -.5, 0]); return {front: k.head(p.title, t)};
    };
  },
}, {exact: ['names']});
