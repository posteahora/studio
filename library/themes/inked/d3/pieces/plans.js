// Two or three offers side by side with their price; one is recommended. A full screen.
// Props: title, items ({label, price, value}: value is how many of `of` things are in it), of, best. times: each offer, then the best.
import {piece} from '../../kit.js';

export const meta = {duration: 4.6, live: true, opens: true, says: true};
export const defaults = {title: 'Which plan to take', items: [{label: 'Trial', value: 1, price: '$0'}, {label: 'Studio', value: 4, price: '$29'}, {label: 'Agency', value: 5, price: '$90'}], of: 5, best: 2};

export const mount = piece(defaults, {beats: [.4, .8, 1.2, 2.2], draw(k, {title, items, of, best}, t) {
  const {is, scene, heading, low, plate, T, M, mid, K, W, A, Y, C, P, D, on, range, slam, thrown, g, badge, sign, starry, soft, part, blend, big, sparks} = k, list = items.slice(0, 3), n = list.length, top = low(title) + 40, w = (310 - 10 * (n - 1)) / n, end = 2.2, q = best ? k.land(part(t, end, .35)) : 0, many = Math.min(5, of), H = Math.min(266, 478 - top);
  return scene(t, {cy: 330, f: is(C, C)}) + heading(t, title) + list.map((o, i) => { const hot = i === best - 1, x = 25 + i * (w + 10) + w / 2, f = hot && t > end ? is(Y, Y, Y, P) : is(W, A, W, W), s = 1 + (hot ? .07 : -.04) * q, c = on(f), y = top + H / 2; return thrown(t, .4 + i * .4, g({x, y, s, turn: is([-2, 1, 2][i], 0, [-1.5, .8, 1.5][i], 0)}, plate(-w / 2, -H / 2, w, H, f) + M(0, -H / 2 + 32, o.label, 23, c, {a: 'middle', fit: w - 14}) + T(0, -H / 2 + 76, o.price, 40, hot ? c : is(P, k.H, k.H, K), {a: 'middle', fit: w - 14}) + range(many).map(j => { const Y0 = -H / 2 + 106 + j * (H - 116) / many, yes = j < o.value; return g({x: 0, y: Y0 + 6}, sign(yes ? 'check' : 'minus', 0, 0, 22, yes ? c : blend(f, c, .35), 5.6)); }).join('')), {dx: 0, dy: 500}); }).join('') + (best ? (x => slam(t, end, x + w / 2 - 4, top - 6, badge(x + w / 2 - 4, top - 8, 19, (X, Q) => sign('star', X, Q, 20, on(P)), P)) + sparks(t, end + .15, x + w / 2 - 4, top - 8, 30, 9))(25 + (best - 1) * (w + 10) + w / 2) : '');
}});
