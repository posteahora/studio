// A discount as a ticket that is cut off. A full screen.
// Props: value (the discount), label (on what), code, note (until when). times: the discount, then the code.
import {piece} from '../../kit.js';

export const meta = {duration: 3.8, live: true, says: true};
export const defaults = {value: '-20%', label: 'on your first order', code: 'HOLA20', note: 'until Sunday'};

export const mount = piece(defaults, {beats: [.25, 1.6], draw(k, {value, label, code, note}, t) {
  const {is, look, scene, F, O, K, W, A, C, D, Y, P, H, T, M, g, slam, thrown, shout, line, blend, dots, tag, quake, part, glide, poly, R, path, sparks, countUp, soft, burst, pop, on} = k, q = glide(part(t, 1.5, .4)), w = 304, h = 214, notch = side => F([[0, 0]], null), f = is(Y, Y, Y, W);
  const ticket = (top, H1, fill, marks) => { const d = `M${-w / 2} ${top}H${w / 2}V${top + H1}H${-w / 2}Z`; return g({x: 6, y: 8}, path(d, K, {o: look === 'half' ? .3 : 1})) + path(d, fill, {stroke: K, sw: 5}) + dots(blend(fill, look === 'manga' ? K : P, .28), top + H1 - 60, 58, 0, 4, {p: 10, x: -w / 2 + 4, w: w - 16}) + marks; };
  return scene(t, {cy: 280, f: is(C, C)}) + g(quake(t, .4), g({x: 180, y: 250, turn: is(-5, -2, -3, -6)}, slam(t, .1, 0, 0, ticket(-120, 172, f, slam(t, .25, 0, -24, shout(0, 0, value, 100, is(W, Y, W, P), {a: 'middle', fit: 270, side: P})) + M(0, 43, label, 24, K, {a: 'middle', fit: 270}))) + (t > .35 ? g({x: 4 * q, y: 26 * q, turn: 5 * q}, ticket(52, 92, is(W, W, W, K), T(0, 52 + 58, code, 44, is(H, H, H, W), {a: 'middle', fit: 250})) + line([[-w / 2, 52], [w / 2, 52]], look === 'manga' ? W : K, 3, 1, {dash: [9, 8]})) : '')))
    + (q > 0 && q < 1 ? g({x: 180 - 170 + 340 * q, y: 306}, k.sign('cross', 0, 0, 34, K, 6)) : '') + slam(t, 1.9, 180, 474, tag(180, 452, note, 22, {f: is(K, K, K, K)}));
}});
