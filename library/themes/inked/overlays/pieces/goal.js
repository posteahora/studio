// How close a goal is, as a bar with its marks. Under the face.
// Props: label, value, of.
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, over: true};
export const defaults = {label: 'Goal of the month', value: 7, of: 10};

export const mount = piece(defaults, {draw(k, {label, value, of}, t, {left}) {
  const {is, gauge, tag, slam, thrown, bye, T, big, Y, P, K, W, part, soft, badge, sign, on, pop} = k, q = Math.min(1, value / of) * soft(part(t, .5, 1));
  return bye(left, thrown(t, .1, tag(150, 384, label, 21, {room: 220})) + pop(t, .25, 180, 450, gauge(38, 434, 276, q, {h: 30, colour: Y})) + slam(t, .5, 290, 402, tag(294, 380, `${Math.round(value * soft(part(t, .5, 1)))}/${of}`, 28, {face: big, f: is(Y, Y, Y, P), room: 90})) + slam(t, .4, 326, 449, badge(322, 449, 19, (X, Q) => sign('flag', X, Q, 21, on(P)), P)));
}});
