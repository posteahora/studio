// A page of the story: the speaker in the large panel, two pictures of the user's in the small ones, a line of the narrator in each. A full screen.
// Props: images (two), items (two or three short lines: the speaker's, then one for each picture). times: each panel.
import {piece} from '../../kit.js';

export const meta = {duration: 4.4, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {images: [], items: ['I opened at six', 'Coffee was free', 'They came back']};

export const mount = piece(defaults, {beats: [.1, 1.3, 2.4], draw(k, {items}, t) {
  const {is, R, A, W, K, C, Y, D, P, pane, box, slant, inWindow, me, art, opened, part, tag, tagWide, slam, focus, blend, dots, rays, look, shown} = k, one = is([[-8, -8], [368, -8], [368, 306], [-8, 352]], box(13, 13, 334, 336), box(24, 90, 312, 226), [[13, 13], [347, 13], [347, 330], [13, 372]]), two = is([[-8, 368], [172, 345], [150, 648], [-8, 648]], box(13, 361, 161, 266), box(24, 330, 150, 166), [[13, 386], [186, 364], [160, 627], [13, 627]]), three = is([[188, 343], [368, 320], [368, 648], [166, 648]], box(186, 361, 161, 266), box(186, 330, 150, 166), [[200, 362], [347, 343], [347, 627], [174, 627]]), put = (i, x, y, room, f) => slam(t, [.4, 1.5, 2.6][i], x, y + 14, items[i] ? tag(x, y, items[i], i ? 18 : 24, {room, f, turn: is(-3, 0, -1, -5)}) : '');
  const behind = is(rays(180, 230, C, blend(C, W, .3), t), R(0, 0, 360, 400, C) + focus(180, 170, 128, 140, 60, W, t, .02), '', R(0, 0, 360, 400, W) + focus(180, 180, 130, 150, 80, K, t, .018));
  return (look === 'half' ? k.scene(t) : R(0, 0, 360, 640, is(K, A, A, W))) + opened(part(t, .05, .4), pane(one, look === 'half' ? rays(180, 230, Y, blend(Y, W, .5), t) + inWindow(24, 90, 312, 226, '', {z: .8}) : inWindow(is(-8, 13, 0, 13), is(20, 40, 0, 30), is(376, 334, 0, 334), is(332, 309, 0, 342), '') .replace(/^/, behind)), {h: 380}) + opened(part(t, 1.3, .35), pane(two, art(0, is(-8, 13, 24, 13), is(345, 361, 330, 364), 180, 283, 1.03 + .05 * part(t, 1.3, 3))), {w: 190, y: 330, h: 310}) + opened(part(t, 2.4, .35), pane(three, art(1, 166, is(320, 361, 330, 343), 202, 310, 1.03 + .05 * part(t, 2.4, 2))), {x: 160, w: 200, y: 310, h: 330, from: 'right'})
    + put(0, 180, is(276, 316, 288, 290), 300, is(Y, Y, Y, K)) + put(1, 94, 456, 156) + put(2, 262, is(438, 456, 456, 436), 156);
}}, {shot: true});
