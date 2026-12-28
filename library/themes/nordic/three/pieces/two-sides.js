// A picture on two threads turns round and shows its other side: before and after, plan and result. Props: images (two of the user's own), names (a
// word for each), note (what it is). times: when the second side is said.
import {PI, glide, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], names: ['Before', 'After'], note: 'the same room'};

export const mount = solid(defaults, {
  beats: [1.4],
  build(k, p, s) {
    s.wall(-4.6, .18); const side = i => s.photo(i, 6.4, 8, (W, H) => k.T(13, H - 17, p.names[i], 37, k.W, {fit: W - 26}), i ? .3 : .42), g = s.add(s.group(s.board(6.4, 8, .16, side(0), k.edge, side(1)), s.rod([-2.6, 4, 0], [-2.6, 14, 0], .022), s.rod([2.6, 4, 0], [2.6, 14, 0], .022)));
    return (t, now) => { const q = glide(part(t, 1.1, 1.1)); g.position.y = mix(14, 1.1, soft(part(now, 0, .7))); g.rotation.y = -.22 + .1 * Math.sin(now * 2) * (1 - q) + (PI + .34) * q + .05 * Math.sin(now * 2.4); return {front: k.ups(24, 478, p.note, k.K, t, .7)}; };
  },
});
