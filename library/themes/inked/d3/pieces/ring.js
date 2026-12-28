// One share of a whole as a round picture that fills. A full screen.
// Props: value (per cent), label, note. times: the figure.
import {piece} from '../../kit.js';

export const meta = {duration: 3.8, live: true, opens: true, says: true};
export const defaults = {value: 72, label: 'watch without sound', note: 'so write it on the screen'};

export const mount = piece(defaults, {beats: [.3], draw(k, {value, label, note: under}, t) {
  const {is, scene, mark, O, line, PI, K, W, Y, C, P, D, blend, soft, part, shout, tag, slam, dots, round, g, quake, black, hatch, R} = k, q = value / 100 * soft(part(t, .3, 1)), x = 180, y = 250, r = 118, a = -PI / 2, end = a + 2 * PI * q, tip = s => [x + r * Math.cos(s), y + r * Math.sin(s)], f = is(Y, Y, Y, P);
  return scene(t, {cy: y, f: is(P, C)}) + O(x + 6, y + 8, r, K, {o: is(1, 1, .3, 1)}) + O(x, y, r, is(blend(P, K, .45), blend(C, W, .7), W, W)) + (black ? round(x, y, r, hatch(x - r, y - r, 2 * r, 2 * r, K, 8, 1.4)) : '') + (q > .001 ? k.poly([[x, y], ...k.range(61).map(i => tip(a + (end - a) * i / 60))], R(x - r, y - r, 2 * r, 2 * r, f) + dots(blend(f, K, .16), y - r, 2 * r, 0, 6.4)) : '') + O(x, y, r, null, {stroke: K, sw: 7}) + (q > .01 ? line([tip(a), [x, y], tip(end)], K, 6, 1, {cap: 'round'}) : '') + slam(t, .35, x, y, g({x, y, turn: is(-6, 0, -3, -6)}, shout(0, 32, `${Math.round(q * 100)}%`, 92, W, {a: 'middle', fit: 230}))) + slam(t, .8, 180, 404, tag(180, 384, label, 26, {f: is(K, K, K, K)})) + slam(t, 1.3, 180, 460, tag(180, 440, under, 20));
}});
