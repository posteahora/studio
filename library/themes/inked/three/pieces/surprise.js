// A box shakes, its lid flies off and the user's picture jumps out on a burst. A full screen.
// Props: images (one), title, note. times: the box opens.
import {land, mix, part, solid} from '../../solid.js';

export const meta = {duration: 3.8, opens: true, says: true};
export const defaults = {images: [], title: 'What do I post today?', note: 'Before and after'};

export const mount = solid(defaults, {
  beats: [1.2],
  build(k, p, s) {
    s.ground(-7); const f = k.black ? k.W : k.is(k.P, k.C, k.C, k.W), side = s.face(5.4, 3.8, (W, H) => k.R(0, 0, W, H, f) + (k.black ? k.hatch(0, 0, W, H, k.K, 10, 1.4) : k.dots(k.blend(f, k.K, .25), 0, H, 0, 5, {w: W, p: 12})) + k.R(W / 2 - 13, 0, 26, H, k.black ? k.P : k.Y) + k.line([[W / 2 - 13, 0], [W / 2 - 13, H]], k.K, 3) + k.line([[W / 2 + 13, 0], [W / 2 + 13, H]], k.K, 3)), box = s.add(s.box(5.4, 3.8, 5.4, [side, side, k.K, f, side, side])), lid = s.add(s.box(6, .9, 6, k.black ? k.P : k.Y)), card = s.add(s.box(4.5, 4.9, .3, [k.W, k.W, k.W, k.W, s.drawnOn(0, 4.5, 4.9, undefined, {m: 9}), k.W]));
    return (t, now) => {
      const come = part(t, 0, .4), open = part(t, 1.2, .45), shake = t > .5 && t < 1.2 ? Math.sin(t * 44) * .07 : 0, up = land(part(t, 1.25, .5)); box.position.set(0, mix(10, -5.1, come ** 2), 0); box.rotation.set(0, .5, shake); lid.position.set(6 * open, box.position.y + 2.3 + 9 * open - 4 * open * open, -3 * open); lid.rotation.set(open * 2, .5, shake - open * 2.6); lid.visible = open < 1;
      card.visible = up > 0; card.position.set(0, mix(-5, -.35, up) + Math.sin(now * 1.8) * .12, 1.2 * up); card.rotation.set(-.05, Math.sin(now * 1.2) * .14 + (1 - up) * 2, .05); card.scale.setScalar(Math.max(.05, up)); s.look([0, 3.6, 26], [0, -1.6, 0]);
      return {back: up > 0 ? k.burst(180, 292, 190 * up, 190 * up, k.is(k.Y, k.Y, k.Y, k.W), {n: 19, seed: 3 + k.step(now) % 3}) : '', front: k.head(p.title, t) + k.slam(t, 1.6, 180, 430, k.tag(180, 404, p.note, 28, {face: k.big, f: k.is(k.W, k.W, k.W, k.K)}))};
    };
  },
});
