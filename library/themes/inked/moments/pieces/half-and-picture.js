// The speaker above, a picture of the user's below, split by a slanted gutter; a line on each. A full screen.
// Props: images (one), one (about the speaker), two (about the picture). times: the picture.
import {piece} from '../../kit.js';

export const meta = {duration: 3.8, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {images: [], one: 'I plan', two: 'You cook'};

export const mount = piece(defaults, {beats: [.7], draw(k, {one, two}, t) {
  const {is, look, R, A, W, K, C, Y, P, live, shotDrawn, hero, pane, art, land, part, mix, slam, tag, big, outline, line, rays, blend, focus, F, me, inWindow} = k, q = land(part(t, .7, .45)), y = mix(660, 340, q), d = is(28, 0, 12, 44), h = 340;
  const top = look === 'half' ? k.me(0, 0, 360, mix(640, 356, q), q) : look === 'manga' ? R(0, 0, 360, 640, W) + focus(180, 200, 150, 150, 80, K, t, .018) + inWindow(0, 0, 360, mix(640, 390, q)) : is(rays(180, 220, C, blend(C, W, .3), t), R(0, 0, 360, 640, C) + focus(180, 200, 140, 150, 60, W, t, .02), '', '') + inWindow(0, 0, 360, mix(640, 380, q)), low = [[-9, y + d], [369, y - d], [369, 660], [-9, 660]];
  return top + (q > 0 ? pane(low, art(0, 0, y - d - 2, 360, 640 - y + d + 4, 1.03 + .06 * part(t, .7, 3)), 1) + line([low[0], low[1]], is(W, A, W, W), 15) + line([[-9, y + d - 8], [369, y - d - 8]], K, 5) + line([[-9, y + d + 8], [369, y - d + 8]], K, 5) : '') + slam(t, 1.05, 96, 306, tag(100, 270 + d * .4, one, 33, {face: big, f: is(Y, Y, Y, K), room: 190})) + slam(t, 1.25, 250, 440, tag(250, 424, two, 33, {face: big, f: is(P, W, W, P), room: 200}));
}}, {shot: true});
