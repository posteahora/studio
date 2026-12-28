// Three steps rise with the user's pictures on them, the first place last. Props: names (first, second, third), images (in the same order), title.
// times: when the third, the second and the first are said.
import {PI, glide, land, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {images: [], title: 'My three favourites', names: ['Reels', 'Mail', 'Posters']};
const BEATS = [.5, 1.1, 1.8];

export const mount = solid(defaults, {
  beats: BEATS,
  build(k, p, s) {
    s.ground(-6.6); const spots = [[0, 5.2, k.Y, 2], [-3.3, 3.8, k.W, 1], [3.3, 2.7, k.H, 0]], all = p.names.slice(0, 3).map((name, i) => {
      const [x, h, colour, beat] = spots[i], step = s.box(3.1, h, 3.1, [colour, colour, colour, colour, s.face(3.1, h, (W, H) => k.R(0, 0, W, H, colour) + k.R(0, 0, W, 9, k.lit(colour)) + k.T(W / 2, k.pixels && k.look !== 'quest' ? 62 : 66, String(i + 1), k.pixels && k.look !== 'quest' ? 38 : 58, k.on(colour), {a: 'middle'})), colour]), picture = s.framed(i % Math.max(1, k.count), 2.5, 2.9, {d: .4, rim: .2, colour: k.W}); s.add(step, picture); return {name, x, h, beat, step, picture};
    });
    return (t, now) => {
      const labels = []; s.look([mix(3, 0, soft(part(t, 0, 2))), 3.4, 26.4], [0, -.7, 0]);
      all.forEach((o, i) => { const q = land(part(t, BEATS[o.beat] - .15, .5)), top = -6.6 + o.h * q, down = part(t, BEATS[o.beat] + .15, .3); o.step.visible = q > 0; o.step.position.set(o.x, top - o.h / 2, 0); o.picture.visible = down > 0; o.picture.position.set(o.x, top + 1.72 + 9 * (1 - down * down), 0); o.picture.rotation.y = Math.sin(now * 1.2 + i) * .12; const [x, y] = s.at(o.x, -6.6, 1.6); labels.push(k.pop(t, BEATS[o.beat] + .2, x, y + 14, k.X(x, y + 20, o.name, k.size * .52, k.W, {a: 'middle', fit: 104, e: 3.4}))); });
      return {front: k.title(p.title, t, .05, {by: k.size * .9}) + labels.join('') + k.confetti(t, BEATS[2] + .4, 180, 230)};
    };
  },
}, {exact: ['names']});
