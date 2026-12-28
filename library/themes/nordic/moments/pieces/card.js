// The speaker becomes the picture on their own card, which turns over and shows where to find them. The room lies under frosted glass.
// Props: name (two lines), role, place, hours (two lines). times: when the name is said, when the address is.
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {name: ['Clara', 'Vidal'], role: 'interiors', place: '12 Elm St', hours: ['Tuesday to Saturday', 'from 10 to 19']};

export const mount = piece(defaults, {
  draw({me, frame, frost, shadow, clip, G, R, T, S, N, K, M, on, stay, ease}, {name, role, place, hours}, t, {left}) {
    const q = stay(t, .1, .8, left), turn = ease(t, 2.1, .7) - (1 - stay(9, 0, 1, left - .55)), side = Math.max(.002, Math.abs(Math.cos(turn * Math.PI))), [x, y, w, h] = [28, 204, 304, 190], win = frame([0, 0, 360, 640], [x, y, 120, h], q), ink = on(M);
    const front = () => R(x, y, w, h, N) + me(...win, q) + T(162, 268, name[0], 40, K, {fit: 158}) + T(162, 308, name[1], 40, K, {fit: 158}) + S(163, 374, role, K, 'start', 1, {fit: 158}), rear = () => R(x, y, w, h, M) + T(52, 268, place, 40, ink, {fit: 256}) + R(52, 290, 256, HAIR, ink) + S(53, 324, hours[0], ink, 'start', 1, {fit: 256}) + S(53, 350, hours[1], ink, 'start', 1, {fit: 256});
    return frost(0, 0, 360, 640, {veil: .25}) + (q < 1 ? clip(0, y, x + w * q, h, front()) + me(...win, q) : shadow(x + w / 2 * (1 - side), y, w * side, h, .28) + G({at: [180, 0], sx: side, sy: 1}, turn < .5 ? front() : rear()));
  },
  beats: [.5, 2.2],
}, {shot: true, stands: 4.4});
