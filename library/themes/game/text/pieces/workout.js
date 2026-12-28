// One exercise or one step of a practice: its name, how many times, the rounds and a clock that runs out. A full screen.
// Props: name, value (how many), unit ("reps", "minutes"), rounds (1 to 6), done (rounds already done), next (what comes after; may be left out). times: when the figure is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {name: 'Squats', value: 12, unit: 'reps', rounds: 4, done: 2, next: 'Plank, 30 seconds'};
const AT = [.4];

export const mount = shared(defaults, {beats: AT, draw(k, {name, value, unit, rounds, done, next}, t) {
  const {scene, over, heading, X, T, M, note, plate, range, badge, gauge, count, soft, part, fs, ss, pop, slide, enter, low, W, Y, S, Q, N, N2, is, look, ink, pad, mid, prize, clamp, g, land} = k, n = Math.max(1, Math.min(6, Math.round(Number(rounds) || 1))), v = Math.max(0, Math.min(n, Math.round(Number(done) || 0))), y0 = low(name) + 30, u = Math.min(46, 260 / n), tick = part(t, 1.7, .3), h = 218;
  return scene(t, {calm: true}) + heading(t, name) + enter(t, .2, plate(28, y0, 304, h) + g({at: [180, y0 + 80], s: 1 + .18 * Math.sin(Math.PI * part(t, AT[0] + .7, .25))}, T(180, y0 + 76 + fs(104) * is(.46, .28, .46, .33, .34), `${count(value, soft(part(t, AT[0], .8)))}`, fs(104), ink.hot, {a: 'middle', of: `${value}`, fit: 230})) + M(180, y0 + 158, unit, ss(25), ink.ink, {a: 'middle', fit: 250}) + gauge(28 + pad, y0 + h - 34, 304 - 2 * pad, 1 - clamp((t - .6) / 4), {h: 14, n: 20, colour: t > 2.8 ? k.H : Y}), {y: y0 + h / 2})
    + range(n).map(i => { const x = 180 + (i - (n - 1) / 2) * u, y = y0 + h + 44, full = i < v || i === v && tick > 0 && v < n; return pop(t, .5 + i * .08, x, y, g({at: [x, y], s: i === v ? 1 + .3 * Math.sin(Math.PI * tick) : 1}, full ? badge(x, y, 14, 'check', i === v ? Y : k.G) : badge(x, y, 12, i + 1, Q))); }).join('') + (next ? slide(t, 1.9, 0, 24, note(180, y0 + h + 98, next, 21, W, {a: 'middle', fit: 300})) : '') + over();
}});
