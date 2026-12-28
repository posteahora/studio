// What a client asks and what they are answered: two speech frames, the first drawn with a line, the second a white sheet.
// Props: ask, answer (three to five words). times: when each is said.
import {WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {ask: 'Any table for today?', answer: 'Yes, at seven'};

export const mount = piece(defaults, {
  draw({shade, F, D, ups, night, paper, wide, pen, clip, R, K, N, ease}, {ask, answer}, t) {
    const long = s => Math.min(256, Math.max(120, wide(s, 20, {w: 400, ls: -.01}) + 34)), a = long(ask), b = long(answer), q = ease(t, .1, .6), open = ease(t, 1.3, .6), x = 284 - b, frame = `M24 442V398H${24 + a}V442H48L34 456V442Z`;
    return shade() + F(frame, night, .6 * q) + D(frame, q) + ups(41, 427, ask, WHITE, t, .45, 'start', {fit: a - 32}) + F(`M284 498V454H${x}V498H260L274 512V498Z`, N, open) + ups(x + 16, 483, answer, K, t, 1.6, 'start', {fit: b - 30});
  },
  beats: [.45, 1.6],
}, {over: true});
