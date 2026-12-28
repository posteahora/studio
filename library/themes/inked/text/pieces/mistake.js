// The words people use and the words to use in their place: the first are struck out, the second take over. A full screen.
// Props: wrong, right (three to seven words each). times: when the wrong and the right words are said.
import {piece} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {wrong: 'Hello, today I will tell you', right: 'You lose clients here'};

export const mount = piece(defaults, {beats: [.15, 1.7], draw(k, {wrong, right}, t) {
  const {is, look, R, A, W, K, C, D, Y, P, H, blend, pane, balloon, burst, sign, lines, T, M, big, small, words, slam, thrown, pop, line, ease, part, opened, rays, focus, dots, scene, g, quake, spikes, F, badge} = k, cut = ease(t, .95, .35), gone = part(t, 1.55, .3);
  const say = (s, x, y, z, c, face, room) => { const w = k.wrap(s, z, room, 3, face), n = w.rows.length; return w.rows.map((r, i) => words(face, x, y + (i - (n - 1) / 2) * w.size * 1.12 + k.mid(w.size), r, w.size, c, {a: 'middle', fit: room})).join(''); };
  const top = [[13, 13], [347, 13], [347, is(290, 270, 280, 262)], [13, is(320, 296, 280, 306)]], low = [[13, is(332, 308, 292, 318)], [347, is(302, 282, 292, 274)], [347, 627], [13, 627]], trim = is(-22, 0, 0, 0), grow = p => p.map(([x, y]) => [x < 180 ? x + trim : x - trim, y < 40 ? y + trim : y > 600 ? y - trim : y]);
  const one = grow(top), two = grow(low), back = R(0, 0, 360, 640, is(K, A, A, W)), grey = is(blend(D, K, .3), blend(A, K, .18), blend(A, K, .14), W), wx = 180, wy = is(190, 176, 170, 172), rx = 180, ry = is(424, 426, 420, 418);
  return back + pane(one, R(0, 0, 360, 340, grey) + (look === 'manga' ? k.hatch(0, 0, 360, 330, K, 9, 1, .5) : dots(blend(grey, K, .25), 150, 180, 0, 4.6))) + slam(t, .15, wx, wy, balloon(wx, wy, 140, 72, 70, is(290, 270, 262, 272), blend(W, K, .06)) + say(wrong, wx, wy, 29, blend(K, W, .22), small, 226)) + (cut > 0 ? line([[52, wy + 34], [52 + 256 * cut, wy + 34 - 68 * cut]], K, 15) + line([[52, wy + 34], [52 + 256 * cut, wy + 34 - 68 * cut]], P, 9) : '')
    + g(quake(t, 1.9), opened(part(t, 1.55, .32), pane(two, is(() => rays(180, 450, Y, blend(Y, W, .5), t), () => R(0, 0, 360, 640, C) + focus(180, 440, 150, 110, 60, W, t, .022), () => rays(180, 440, blend(Y, W, .3), blend(Y, W, .7), t), () => R(0, 0, 360, 640, W) + focus(180, 430, 176, 118, 90, K, t, .02))()), {y: 270, h: 370, from: 'right'}) + slam(t, 1.75, rx, ry, (look === 'manga' ? '' : burst(rx, ry, 164, 116, W, {n: 17, seed: 4})) + (look === 'cover' ? g({x: rx, y: ry, turn: -4}, say(k.caps(right), 0, 0, 44, K, big, 226)) : look === 'manga' ? g({x: rx, y: ry, turn: -5}, lines(k.edged, 0, -4, right, 40, P, {a: 'middle', room: 290, e: 11, lead: 1.2})) : say(right, rx, ry, 42, K, big, 220))));
}});
