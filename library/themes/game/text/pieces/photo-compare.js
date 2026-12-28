// Two pictures of the same place, face or thing: a line walks across and opens the second. A full screen.
// Props: names (two: before, after), images (two, taken from one point), note (may be left out). times: when the second is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {names: ['Before', 'After'], note: 'one weekend, $60', images: []};
const AT = [1.4];

export const mount = shared(defaults, {beats: AT, draw(k, {names, note: small}, t) {
  const {photo, clip, R, N, W, Y, said, enter, ease, fs, F, O, look, over, pixels, block, note, slide, prize, pop, confetti, part, is, dusk, badge} = k, q = ease(t, AT[0] - .1, 1.1), x = 360 * (1 - q), z = 1.12, live = q > .002 && q < .998, peek = part(t, .5, .8), side = q > 0 ? x : 360 - 26 * Math.sin(Math.PI * peek);
  return photo(0, 0, 0, 360, 640, z) + clip(side, 0, 360 - side, 640, photo(1, 0, 0, 360, 640, z)) + (side > 0 && side < 360 ? R(side - 7, 0, 14, 640, N) + R(side - 3, 0, 6, 640, Y) + badge(side, 330, 20, 'play', Y) : '') + dusk(380, .62) + clip(0, 0, Math.max(0, side), 640, enter(t, .1, said(28 + Math.min(200, k.roomOf(k.caps(names[0]), fs(27))) / 2, 104, names[0], fs(27), {room: 200}), {x: 90, y: 128})) + (t > AT[0] ? enter(t, AT[0] + .5, said(332 - Math.min(200, k.roomOf(k.caps(names[1]), fs(27))) / 2, 104, names[1], fs(27), {f: Y, room: 200}), {x: 270, y: 128, far: .6}) : '') + (small ? slide(t, AT[0] + .9, 0, 24, note(180, 470, small, 24, W, {a: 'middle', fit: 300})) : '') + confetti(t, AT[0] + 1, 180, 250, 24) + over();
}}, {exact: ['names']});
