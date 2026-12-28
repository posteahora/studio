// How much time is left, over the head.
// Props: value, unit, label. times: the figure.
import {piece} from '../../kit.js';

export const meta = {duration: 3.2, live: true, over: true, person: true};
export const defaults = {value: 3, unit: 'days', label: 'until the price goes up'};

export const mount = piece(defaults, {beats: [.1], draw(k, {value, unit, label}, t, {left}) {
  const {is, bolt, slam, tag, bye, F, shout, plate, T, M, K, W, Y, P, A, H, g, big, part, mark, O, line, PI, wide} = k, y = 130, tick = Math.floor(t * 2) / 2 * 2 * PI / 4 * 1.0 + Math.min(1, (t * 2 % 1) * 6) * PI / 4;
  return bye(left, slam(t, .1, 120, y, O(116 + 4, y + 5, 50, K) + O(116, y, 50, W, {stroke: K, sw: 6}) + [0, 1, 2, 3].map(i => line([[116 + 40 * Math.cos(i * PI / 2), y + 40 * Math.sin(i * PI / 2)], [116 + 32 * Math.cos(i * PI / 2), y + 32 * Math.sin(i * PI / 2)]], K, 5)).join('') + line([[116, y], [116 + 30 * Math.sin(tick), y - 30 * Math.cos(tick)]], P, 7, 1, {cap: 'round'}) + line([[116, y], [116, y - 21]], K, 7, 1, {cap: 'round'}) + O(116, y, 6, K) + F([[104, y - 62], [128, y - 62], [128, y - 53], [104, y - 53]], K)) + slam(t, .28, 224, y, g({x: 186, y: y + 24, turn: is(-5, 0, -2, -5)}, shout(0, 0, `${value} ${unit}`, 62, Y, {fit: 150}))) + slam(t, .7, 180, 196, tag(196, 178, label, 19)));
}});
