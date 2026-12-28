// A phrase in one language and the same in another. Under the face.
// Props: text, meaning. times: when the meaning is said.
import {shared} from '../../parts.js';

export const meta = {duration: 3.8, live: true, over: true, tall: true, says: true};
export const defaults = {text: '¿Me lo puede envolver?', meaning: 'Could you wrap it for me?'};
const AT = [1.1];

export const mount = shared(defaults, {beats: AT, draw(k, {text, meaning}, t) {
  const {plate, lines, wrap, T, M, ink, fs, ss, enter, slide, pad, is, small, big, Y, on, S, R, part, soft} = k, room = 312 - 2 * pad, most = is(1, 2, 1, 2, 2), a = wrap(text, ss(25), room, most, small), b = wrap(meaning, ss(21), room, most, small), la = is(1.45, .94, 1.45, 1.06, 1), lb = is(1.55, 1, 1.55, 1.14, 1.14), ha = 26 + a.size * (1 + (a.rows.length - 1) * la), hb = 24 + b.size * (1 + (b.rows.length - 1) * lb), y = 488 - ha - hb - 6;
  return enter(t, 0, plate(24, y, 312, ha + 4) + lines(M, 24 + pad, y + 13 + a.size * is(1, .74, 1, .86, .86), text, ss(25), ink.ink, {room, most, lead: la}), {y: y + ha / 2}) + enter(t, AT[0], plate(24, y + ha + 6, 312, hb, Y) + lines(M, 24 + pad, y + ha + 18 + b.size * is(1, .74, 1, .86, .86), meaning, ss(21), on(Y), {room, most, lead: lb}), {y: y + ha + hb / 2, far: .5});
}}, {over: true});
