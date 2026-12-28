// Where it happens: the place drawn over the whole frame, the speaker in a round window. A full screen.
// Props: images (one: the place), place, note. times: the place is named.
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {images: [], place: 'Centro, Córdoba', note: 'from 9 to 18'};

export const mount = piece(defaults, {beats: [.4], draw(k, {place, note: under}, t) {
  const {is, look, art, round, me, inWindow, O, K, W, A, Y, C, P, D, R, path, land, part, tag, slam, thrown, big, dots, g, focus, sign, rays, blend, soft, mix} = k, q = land(part(t, .1, .45)), x = 180, y = 262, r = 104 * q;
  return art(0, 0, 0, 360, 640, 1.04 + .07 * part(t, 0, 3.4), 'own') + dots(D, 380, 260, 0, 7) + (r > 2 ? g({x: 6, y: 9}, path(`M${x - 26} ${y + r * .9}L${x} ${y + r * 1.44}L${x + 26} ${y + r * .9}Z`, K) + O(x, y, r + 9, K)) + path(`M${x - 30} ${y + r * .86}L${x} ${y + r * 1.42}L${x + 30} ${y + r * .86}Z`, is(Y, Y, Y, P), {stroke: K, sw: 6}) + O(x, y, r + 8, is(Y, Y, Y, P), {stroke: K, sw: 6}) + round(x, y, r, look === 'half' ? me(x - r, y - r, 2 * r, 2 * r) : is(rays(x, y, C, blend(C, W, .3), t), R(0, 0, 360, 640, C), '', R(0, 0, 360, 640, W) + focus(x, y, 60, 70, 60, K, t, .024)) + inWindow(x - r, y - r, 2 * r, 2 * r)) + O(x, y, r, null, {stroke: K, sw: 5}) : '') + slam(t, .4, 180, 436, tag(180, 410, place, 38, {face: big, f: is(K, A, W, W), h: 58})) + thrown(t, .75, tag(180, 468, under, 21, {f: is(Y, Y, Y, P)}));
}}, {shot: true});
