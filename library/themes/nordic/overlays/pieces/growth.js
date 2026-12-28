// A thin curve rises behind the head and its last point says by how much. Give the entry "behind": "around".
// Props: gain ("+38 %"), way (up or down). times: when the figure is said.
import {WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, wraps: true, says: true};
export const defaults = {gain: '+38 %', way: 'up'};

export const mount = piece(defaults, {
  draw({D, O, up, come, ease}, {gain, way}, t) {
    const q = ease(t, .2, 1.5), down = way === 'down', curve = down ? 'M-10 112C62 118 78 132 112 196S216 306 304 312' : 'M-10 318C44 312 74 262 112 212S216 118 304 112', y = down ? 312 : 112;
    return [D(curve, q, WHITE, 2.4) + (q > .97 ? O(304, y, 5 * come(t, 1.65, .3), WHITE) : ''), up(296, down ? 352 : 98, gain, 34, WHITE, t, 1.65, {a: 'end', fit: 180})];
  },
  beats: [1.65],
}, {over: true, around: true});
