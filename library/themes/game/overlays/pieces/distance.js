// From one place to another: the way and how long it takes. Under the face.
// Props: from, to, value ("12 min", "3 km").
import {shared} from '../../parts.js';

export const meta = {duration: 3.4, live: true, over: true, tall: true, says: true};
export const defaults = {from: 'Hotel', to: 'Beach', value: '12 min'};

export const mount = shared(defaults, {draw(k, {from, to, value}, t) {
  const {plate, D, M, T, ink, ss, fs, enter, badge, pin, along, ease, pad, is, look, prize, mid, S, Y, g, N, B, arrow, pop, wide, on} = k, h = 98, y = 488 - h, a = 24 + pad + 14, b = 336 - pad - 14, ly = y + 51, q = ease(t, .4, 1.2), way = [[a, ly], [b, ly]], [x] = along(way, q), w = Math.min(130, k.roomOf(value, fs(23)));
  return enter(t, 0, plate(24, y, 312, h) + D(way, ink.dim, 5, 1, {dash: [7, 7], o: .6}) + D(way, is(k.H, Y, Y, S, Y), 7, q, look === 'quest' ? {dash: [9, 7]} : {}) + badge(a, ly, 9, '', S) + badge(b, ly, 10, 'place', Y) + M(24 + pad, y + 86, from, ss(18), ink.ink, {fit: 130}) + M(336 - pad, y + 86, to, ss(18), ink.ink, {a: 'end', fit: 130}) + (q > 0 && q < 1 ? look === 'world' ? arrow(x, ly, .7, 90) : prize(x, ly - 4, .7, t) : ''), {y: y + h / 2}) + pop(t, .9, 180, y + 14, plate(180 - w / 2, y - 14, w, 44, Y) + T(180 + is(0, 0, 0, 0, 3), y + 8 + mid(fs(23)), value, fs(23), on(Y), {a: 'middle', fit: w - 20}));
}}, {over: true});
