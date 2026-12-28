// A short list ticked off as it is said. Props: items (two or three, one or two words). times: when each is said.
import {WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {items: ['Measure', 'Paint', 'Hang']};

export const mount = piece(defaults, {
  draw: ({shade, D, up, ease}, {items}, t) => shade(362) + items.filter(Boolean).map((s, i) => { const y = 414 + i * 36, a = .2 + i * .75; return D(`M26 ${y - 10}L34 ${y - 2}L49 ${y - 21}`, ease(t, a + .25, .35), WHITE, 2) + up(64, y, s, 31, WHITE, t, a); }).join(''),
  beats: [.2, .95, 1.7],
}, {over: true});
