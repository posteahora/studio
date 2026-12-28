// The speaker in a panel and the list growing below, line by line. A full screen.
// Props: items (two to four, two to four words each). times: each line.
import {piece} from '../../kit.js';

export const meta = {duration: 4.2, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {items: ['Write the hook', 'Film in one take', 'Cut the pauses']};

export const mount = piece(defaults, {beats: [.5, 1.3, 2.1, 2.9], draw(k, {items}, t) {
  const {is, look, scene, frame, inWindow, pane, box, slant, row, R, A, W, K, C, Y, P, D, rays, blend, focus, land, part, between, thrown, me, opened} = k, list = items.slice(0, 4), n = list.length, h = n > 3 ? 40 : 48, top = 488 - n * (h + 10), win = is([-8, -8, 376, top + 4], [13, 13, 334, top - 27], [28, 88, 304, top - 104], [-8, -8, 376, top + 4]);
  const shape = is([[-8, -8], [368, -8], [368, top - 34], [-8, top - 6]], box(...win), box(...win), [[-8, -8], [368, -8], [368, top - 46], [-8, top - 4]]);
  return scene(t, {cy: 420, calm: true, f: is(D, C)}) + opened(part(t, 0, .35), pane(shape, look === 'half' ? rays(180, 200, Y, blend(Y, W, .5), t) + inWindow(...win, '', {z: .86}) : is(rays(180, 200, C, blend(C, W, .3), t), R(0, 0, 360, 640, blend(C, W, .3)) + focus(180, 200, 130, 130, 56, W, t, .02), '', R(0, 0, 360, 640, W) + focus(180, 200, 140, 130, 80, K, t, .018)) + inWindow(win[0], win[1] + is(30, 44, 0, 30), win[2], win[3] - is(30, 44, 0, 30), '', {z: .84}))) + list.map((s, i) => row(t, .5 + i * .8, 32 + is(i % 2 * 8, 0, i % 2 * 8, (n - i) * 5 - 8), top + i * (h + 10), 292, h, s, {sign: 'check', i, size: h * .55})).join('');
}}, {shot: true});
