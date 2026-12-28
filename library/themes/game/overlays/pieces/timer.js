// A clock that runs back while something is being done: a plank, a pause, a rest of dough. Over the head.
// Props: value (seconds at the start), label. The clock runs in real seconds.
import {shared} from '../../parts.js';

export const meta = {duration: 4, live: true, over: true, tall: true, says: true};
export const defaults = {value: 30, label: 'hold the plank'};

export const mount = shared(defaults, {draw(k, {value, label}, t) {
  const {plate, T, M, ink, fs, ss, enter, gauge, pad, is, mid, wide, small, badge, note, W, g, H, Y, part, clamp} = k, n = Math.max(1, Math.round(Number(value) || 1)), left = Math.max(0, n - Math.floor(Math.max(0, t - .4))), z = fs(46), clock = left >= 60 ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : `0:${String(left).padStart(2, '0')}`, w = 214, x = 180 - w / 2, y = 88, beat = (t - .4) % 1, tick = t > .4 && beat < .16 ? 1 - beat / .16 : 0;
  return enter(t, 0, plate(x, y, w, 92) + badge(x + pad + 17, y + 36, 16, 'clock', Y) + g({at: [x + w - 80, y + 36], s: 1 + .05 * tick}, T(x + w - pad, y + 36 + mid(z), clock, z, left <= 3 ? H : ink.hot, {a: 'end', of: n >= 60 ? '0:00' : '0:00', fit: w - 2 * pad - 44})) + gauge(x + pad, y + 68, w - 2 * pad, clamp(1 - Math.max(0, t - .4) / n), {h: 11, n: 15, colour: left <= 3 ? H : Y}), {y: y + 46, far: -1}) + enter(t, .3, note(180, y + 124, label, 20, W, {a: 'middle', fit: 304}), {y: y + 118, far: -.4});
}}, {over: true});
