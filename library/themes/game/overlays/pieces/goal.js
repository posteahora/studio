// How far the goal is: a gauge that fills. Under the face.
// Props: label, value, of (numbers: 7 of 10).
import {shared} from '../../parts.js';

export const meta = {duration: 3.4, live: true, over: true, tall: true};
export const defaults = {label: 'Goal of the month', value: 7, of: 10};

export const mount = shared(defaults, {draw(k, {label, value, of}, t) {
  const {plate, gauge, prize, T, M, ink, fs, ss, enter, soft, part, pad, g, clamp, confetti} = k, v = clamp(Number(value) / (Number(of) || 1)), q = soft(part(t, .4, 1)), n = Math.min(12, Math.max(4, Number(of) <= 12 ? Number(of) : 10)), say = `${Math.round(Number(value) * q)}/${of}`, gx = 24 + pad;
  return enter(t, 0, plate(24, 402, 312, 82) + M(gx, 432, label, ss(20), ink.ink, {fit: 190}) + T(336 - pad, 434, say, fs(25), ink.hot, {a: 'end', of: `${value}/${of}`, fit: 100}) + gauge(gx, 450, 276 - 2 * pad, v * q, {n}) + g({at: [320 - pad, 460], s: v >= 1 && t > 1.4 ? 1 + .15 * Math.sin(t * 9) : 1, o: v >= 1 && t > 1.4 ? 1 : .55}, prize(320 - pad, 460, .95, t)), {y: 440}) + (v >= 1 ? confetti(t, 1.4, 300, 440, 20) : '');
}}, {over: true});
