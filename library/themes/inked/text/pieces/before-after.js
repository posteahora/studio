// Two pictures of the user's in one frame, split by a slanted cut that runs across. A full screen.
// Props: images (two), names (two), note. times: the second picture.
import {piece} from '../../kit.js';

export const meta = {duration: 3.8, live: true, says: true};
export const defaults = {images: [], names: ['Before', 'After'], note: 'one weekend, $60'};

export const mount = piece(defaults, {beats: [1.2], draw(k, {names, note}, t) {
  const {is, look, R, A, K, W, Y, P, C, art, poly, line, glide, part, tag, slam, thrown, pane, box, big, sparks, mix, land} = k, q = land(part(t, 1.2, .5)), x = mix(400, 180, q), d = 34, cut = [[x + d, -9], [x - d, 649]], z = 1.02 + .05 * part(t, 0, 4), zone = is([0, 0, 360, 640], [13, 13, 334, 614], [0, 0, 360, 640], [0, 0, 360, 640]);
  const body = art(0, ...zone, z, is('night', 'night', 'night', 'own')) + poly([[x + d, -9], [369, -9], [369, 649], [x - d, 649]], art(1, ...zone, z, 'colour')) + line(cut, W, is(18, 14, 18, 18)) + line(cut, K, 4) + (look === 'novel' ? '' : line(cut.map(([a, b]) => [a + 11, b]), K, 4) + line(cut.map(([a, b]) => [a - 11, b]), K, 4));
  return R(0, 0, 360, 640, A) + (look === 'novel' ? pane(box(...zone), body) : body) + slam(t, .15, 92, 130, tag(96, 104, names[0], 29, {face: big, f: is(K, A, W, W), room: 150})) + slam(t, 1.45, 262, 130, tag(264, 104, names[1], 29, {face: big, f: is(Y, Y, Y, P), room: 150})) + slam(t, 1.9, 180, 446, tag(180, 424, note, 25));
}});
