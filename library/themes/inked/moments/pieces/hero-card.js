// The speaker as a hero of the story: the window, the name and what they are good at. A full screen.
// Props: name, role, items (two or three {label, value}, out of ten). times: the name, then each mark.
import {piece} from '../../kit.js';

export const meta = {duration: 4.2, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {name: 'Clara', role: 'pastry chef', items: [{label: 'Dough', value: 9}, {label: 'Patience', value: 7}]};

export const mount = piece(defaults, {beats: [.3, 1.2, 1.7, 2.2], draw(k, {name, role, items}, t) {
  const {is, look, scene, R, A, W, K, C, Y, P, D, F, pane, box, slant, inWindow, me, rays, blend, focus, gauge, note, slam, thrown, opened, part, soft, tag, block, edged, T, caps, g, big, plate, M, dots} = k, list = items.slice(0, 3), n = list.length, y0 = 400, step = Math.min(48, 96 / n * 1.0), win = [40, 92, 280, 236];
  return scene(t, {cy: 210, calm: true, f: is(P, C)}) + thrown(t, .05, plate(28, 80, 304, 414, is(K, A, W, W)) + pane(is(slant(...win, 8), box(...win), box(...win), slant(...win, 10)), look === 'half' ? me(...win) : is(rays(180, 220, Y, blend(Y, W, .5), t), R(0, 0, 360, 400, C) + focus(180, 210, 110, 110, 50, W, t, .024), '', R(0, 0, 360, 400, W) + focus(180, 210, 120, 110, 70, K, t, .02)) + inWindow(win[0], win[1] + 8, win[2], win[3] - 8, '', {z: .88})), {dx: 0, dy: 560}) + slam(t, .3, 180, 336, g({x: 180, y: 336, turn: is(-4, 0, -2, -5)}, is(block, edged, edged, edged)(0, 16, caps(name), 56, is(Y, Y, Y, P), {a: 'middle', fit: 280}))) + slam(t, .6, 180, 374, tag(180, 358, role, 19, {f: is(P, Y, P, K)}))
    + list.map((o, i) => { const y = y0 + i * step, a = 1.2 + i * .5; return t < a - .2 ? '' : M(46, y + 18, o.label, 21, is(W, K, K, K), {fit: 100}) + gauge(156, y + 2, 118, o.value / 10 * soft(part(t, a, .6)), {h: 18}) + T(316, y + 20, o.value, 25, is(Y, K, K, K), {a: 'end', fit: 36}); }).join('');
}}, {shot: true});
