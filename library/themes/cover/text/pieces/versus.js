// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: first and second {title, value}. The second is the one that wins. times: when each is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw(k, p, t) {
  const a = [p.first, p.second], side = (o, i) => { const x = i * 162, q = glide(part(t, .1 + i * 1.1, .7)); return k.in(t, .15 + i * 1.1, k.T(x + 24, 148, o.title, 31, i ? k.K : k.G, {fit: 110}) + k.M(x + 24, 184, o.value, 27, i ? k.S : k.blend(k.G, k.K, .25), {fit: 110}), i) + k.clip(x, 0, i ? 198 : 162, 640, i ? k.O(261, 440, 30 * q, k.Q) : k.O(81, 440, 78 * q, k.Q)); }; return k.field() + k.R(0, 0, 162, 640 * glide(part(t, 0, .6)), k.K) + side(p.first, 0) + side(p.second, 1);
}});
