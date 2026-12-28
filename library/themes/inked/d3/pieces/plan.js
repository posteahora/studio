// What happens when: three or four stops down one line. A full screen.
// Props: title, items ({label, value}: what, when). times: each stop.
import {piece} from '../../kit.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'Your first month', items: [{label: 'One reel', value: 'Week 1'}, {label: 'Three reels', value: 'Week 2'}, {label: 'First client', value: 'Week 4'}]};

export const mount = piece(defaults, {beats: [.4, 1.2, 2, 2.8], draw(k, {title, items}, t) {
  const {is, scene, heading, low, line, tag, tagWide, slam, badge, sign, K, W, Y, C, P, H, part, big, thrown, on} = k, list = items.slice(0, 4), n = list.length, top = low(title) + 58, step = (464 - top) / Math.max(1, n - 1) * .96, y = i => top + i * step, x = 66, q = part(t, .3, .4 + n * .8), lit = i => t > .4 + i * .8;
  return scene(t, {cy: 320, calm: true, f: is(C, C)}) + heading(t, title) + line([[x, y(0)], [x, y(n - 1)]], K, 18, q) + line([[x, y(0)], [x, y(n - 1)]], is(W, W, Y, P), 8, q) + list.map((o, i) => { const end = i === n - 1, z = 30; return slam(t, .4 + i * .8, x, y(i), badge(x, y(i), end ? 32 : 25, end ? (X, Q) => sign('flag', X, Q, 30, on(is(P, P, P, P))) : i + 1, end ? P : Y)) + thrown(t, .5 + i * .8, tag(114 + tagWide(o.value, 19) / 2, y(i) - 41, o.value, 19, {f: is(K, K, K, K), room: 180})  + tag(110 + Math.min(210, tagWide(o.label, z, big)) / 2, y(i) - 10, o.label, z, {face: big, room: 214, f: end ? is(Y, Y, Y, W) : is(W, W, W, W), c: K}), {dx: 360}); }).join('');
}});
