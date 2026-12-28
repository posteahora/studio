// The end of the video: what is ready and what to do now. A full screen.
// Props: title (two to four words), label (what it is), button (one to three words). times: when the title and the button are said.
import {piece} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true, shot: true, person: true};
export const defaults = {title: 'It is ready', label: 'Your first reel', button: 'Save this'};

export const mount = piece(defaults, {beats: [.2, 1.3], draw(k, {title, label, button}, t) {
  const {is, look, scene, hero, slam, thrown, tag, block, edged, T, lines, caps, g, K, W, Y, P, C, H, D, A, R, pane, box, inWindow, focus, rays, blend, plate, quake, mid, big, F, sign, dots, starry, range, pop, on} = k, press = 1 - .06 * Math.max(0, Math.sin((t - 1.9) * 5)) * (t > 1.9 && t < 2.5);
  const button_ = (x, y, f, c = on(f)) => { const z = Math.min(34, k.sized(caps(button), 34, 210)), w = k.wide(caps(button), z) + 74; return slam(t, 1.3, x, y, g({x, y, turn: is(-4, 0, -2, -5), s: press}, plate(-w / 2, -30, w, 60, f) + sign('save', -w / 2 + 27, 0, 24, c) + T(12, mid(z), caps(button), z, c, {a: 'middle', fit: w - 60}))); };
  const head = (y, size, colour, room = 304) => slam(t, .2, 180, y, g({x: 180, y, turn: is(-5, 0, -2, -6)}, lines(is(block, T, T, edged), 0, 0, caps(title), Math.min(size, k.sized(caps(title), size, room * 1.5)), colour, {a: 'middle', room, most: k.sized(caps(title), size, room) < size * .7 ? 2 : 1, lead: is(1.1, 1.02, 1.02, 1.16)})));
  return is(
    () => rays(180, 260, P, blend(P, W, .3), t) + dots(D, 420, 230, 0, 7) + hero(0, 34, 1, {edge: 5}) + g(quake(t, .4), head(128, 76, Y)) + thrown(t, .6, tag(180, 158, label, 22, {f: K, c: W})) + button_(180, 474, Y),
    () => R(0, 0, 360, 640, A) + pane(box(13, 13, 334, 338), R(0, 0, 360, 360, C) + focus(180, 210, 118, 128, 56, W, t, .024) + inWindow(62, 84, 236, 268)) + pane(box(13, 363, 334, 264), R(0, 350, 360, 290, D) + dots(blend(D, C, .45), 480, 150, 0, 5)) + head(414, 50, W, 290) + thrown(t, .6, tag(180, 334, label, 20)) + button_(180, 472, Y),
    () => scene(t, {cy: 300}) + range(4).map(i => pop(t, .5 + i * .1, [48, 314, 52, 312][i], [120, 150, 330, 360][i], starry([48, 314, 52, 312][i], [120, 150, 330, 360][i], 17, i % 2 ? W : Y))).join('') + g({x: 180, y: 288, turn: 1.6}, R(-98, -138, 208, 292, K, 0, .3) + F(box(-104, -146, 208, 292), W, {stroke: K, sw: 5}) + k.clip(-92, -134, 184, 230, k.me(-92, -134, 184, 230)) + k.outline(box(-92, -134, 184, 230), 3.5) + T(0, 130, label, 25, K, {a: 'middle', fit: 184})) + head(118, 52, H) + button_(180, 456, Y, K),
    () => R(0, 0, 360, 640, W) + focus(180, 300, 150, 200, 90, K, t, .02) + hero(0, 34, 1, {edge: 6}) + head(126, 62, P) + thrown(t, .6, tag(200, 156, label, 21, {f: K})) + button_(180, 474, P))();
}}, {shot: true});
