// How few chances there are: some of the hearts break. Over the head.
// Props: count (up to five), lost, label. times: when they go.
import {piece} from '../../kit.js';

export const meta = {duration: 3.2, live: true, over: true, person: true};
export const defaults = {count: 3, lost: 2, label: 'seconds to hook them'};

export const mount = piece(defaults, {beats: [.9], draw(k, {count, lost, label}, t, {left}) {
  const {is, path, g, pop, range, slam, tag, K, W, Y, P, blend, part, bye, black, line, clamp} = k, n = Math.min(5, count), gap = 62, heart = 'M0 24C-42 -4 -24 -32 0 -11C24 -32 42 -4 0 24Z';
  return bye(left, range(n).map(i => { const x = 180 + (i - (n - 1) / 2) * gap, y = 120, off = i >= n - lost, a = .9 + (n - 1 - i) * .3, q = off ? part(t, a, .5) : 0; const one = (sx, turn, dx, clipX) => g({x: x + dx * q, y: y + 7 * q * q, turn: turn * q}, k.clip(clipX, -40, 40, 80, g({x: 3, y: 4}, path(heart, K)) + path(heart, q > 0 ? blend(W, K, .4) : P, {stroke: K, sw: 5}) + path('M-14 -8C-14 -14 -8 -16 -5 -14', null, {stroke: W, sw: 4}))); return pop(t, .1 + i * .1, x, y, q > 0 ? one(1, -20, -16, -40) + one(1, 20, 16, 0) : one(1, 0, 0, -40) + one(1, 0, 0, 0)); }).join('') + slam(t, .55, 180, 176, tag(180, 158, label, 21)));
}});
