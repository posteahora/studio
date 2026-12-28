// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {piece} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = piece(defaults, {beats: [.1, 1.2], draw(k, {first, second}, t) {
  const {is, look, R, A, W, K, C, D, Y, P, pane, art, opened, part, slam, thrown, tag, shout, rays, blend, g, quake, plate, box, big, T, W: white} = k, d = is(50, 17, 0, 42), top = [[-8, -8], [368, -8], [368, 316 - d], [-8, 316 + d]], low = [[-8, 330 + d], [368, 330 - d], [368, 648], [-8, 648]], edge = is(0, 13, 13, 0);
  if (look === 'half') {
    const side = (i, x, s, a, f, how) => opened(part(t, a, .35), pane(box(x, 100, 158, 388), i ? rays(x + 79, 280, Y, blend(Y, W, .5), t) + art(1, x, 236, 158, 252, 1, 'colour') : art(0, x, 100, 158, 388, 1, how)), {x, w: 158, y: 90, h: 410, from: i ? 'right' : 'left'}) + slam(t, a + .2, x + 79, 140, tag(x + 79, 116, s.title, 21, {f: i ? C : W, room: 146})) + slam(t, a + .4, x + 79, 440, shout(x + 79, i ? 212 : 456, s.value, 60, i ? Y : W, {a: 'middle', fit: 140}));
    return k.scene(t) + side(0, 16, first, .1, W, 'night') + side(1, 186, second, 1.2, Y);
  }
  const trim = p => p.map(([x, y]) => [Math.max(edge, Math.min(360 - edge, x)), Math.max(edge, Math.min(640 - edge, y))]), turn = is(-15.5, -5, 0, -12.5);
  return R(0, 0, 360, 640, is(K, A, A, W)) + g(quake(t, 1.45, 6), opened(part(t, .1, .4), pane(trim(top), look === 'cover' ? art(0, 0, 0, 360, 370, 1, 'night') : art(0, 0, 0, 360, 360))) + opened(part(t, 1.2, .4), pane(trim(low), look === 'cover' ? rays(180, 470, Y, blend(Y, W, .55), t) : art(1, 0, 280, 360, 360, 1, is('own', 'colour', 'own', 'own'))), {from: 'right'})
    + g({x: 180, y: 180, turn}, thrown(t, .3, tag(-96, -78, first.title, 24, {turn: 0, f: is(K, undefined, W, W), room: 180})) + slam(t, .45, 0, 10, shout(0, 24, first.value, is(74, 72, 60, 58), W, {a: 'middle', fit: 300, side: C}))) + g({x: 180, y: 424, turn}, thrown(t, 1.4, tag(96, -84, second.title, 24, {turn: 0, f: is(K, Y, Y, K), room: 180}), {dx: 360}) + slam(t, 1.55, 0, 10, shout(0, 24, second.value, is(84, 78, 60, 66), Y, {a: 'middle', fit: 304}))));
}});
