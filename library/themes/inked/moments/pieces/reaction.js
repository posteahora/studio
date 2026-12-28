// Three slanted panels with the speaker, each larger than the last, for a surprise or a doubt; the head is whole in every one.
// Props: items (up to three words or short lines, one for a panel). times: each panel.
import {piece} from '../../kit.js';

export const meta = {duration: 3, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {items: ['What?', 'How much?', 'For a week?']};

export const mount = piece(defaults, {beats: [.05, .7, 1.35], draw(k, {items}, t) {
  const {is, look, R, A, W, K, C, Y, P, D, pane, opened, part, g, focus, tag, slam, rays, blend, quake, big, inWindow} = k, cut = is(20, 0, 10, 26), h = [[13, 138], [150, 318], [330, 627]], f = [D, C, is(Y, C, Y, W)];
  return R(0, 0, 360, 640, is(K, A, A, W)) + h.map(([a, b], i) => { const p = [[13, a + (i ? cut / 2 : 0)], [347, a - (i ? cut / 2 : 0)], [347, b - (i < 2 ? cut / 2 : 0)], [13, b + (i < 2 ? cut / 2 : 0)]], z = [.4, .56, .84][i], at = .05 + i * .65, cy = (a + b) / 2, ground = look === 'manga' ? R(0, a - 20, 360, b - a + 40, i === 1 ? K : W) + focus(180, cy, 60 + i * 34, 70 + i * 26, 70, i === 1 ? W : K, t + i, .024) : rays(180, cy, f[i], blend(f[i], i ? W : C, .35), t + i, 19); return opened(part(t, at, .3), pane(p, g(quake(t, at + .25, 4), ground + inWindow(0, a - 6, 360, b - a + 26, '', {z}))), {y: a - 20, h: b - a + 40, from: i % 2 ? 'right' : 'left'}) + (items[i] ? slam(t, at + .25, i ? 82 : 270, i === 2 ? 372 : cy, tag(i ? 86 : 268, i === 2 ? 348 : cy - 20, items[i], [24, 27, 29][i], {face: big, room: 150, f: is([W, Y, P][i], [W, Y, Y][i], [W, W, P][i], [K, P, P][i]), turn: i % 2 ? -5 : 4})) : ''); }).join('');
}}, {shot: true});
