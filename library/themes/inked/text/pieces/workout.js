// An exercise: how many, how many rounds are done, what comes next. A full screen.
// Props: images (one: the exercise), name, value, unit, rounds, done, next. times: the number is said.
import {countUp, piece} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], name: 'Squats', value: 12, unit: 'reps', rounds: 4, done: 2, next: 'Plank, 30 seconds'};

export const mount = piece(defaults, {beats: [.4], draw(k, {name, value, unit, rounds, done, next}, t) {
  const {is, look, scene, heading, slam, shout, tag, starry, range, pop, W, Y, K, P, C, D, H, A, g, quake, burst, thrown, soft, part, sign, blend, on, T, big, sparks} = k, n = Math.min(6, rounds), step = Math.min(56, 290 / n);
  return scene(t, {cy: 266, f: is(P, C)}) + heading(t, name) + g(quake(t, .55), slam(t, .4, 180, 264, (look === 'manga' ? '' : burst(180, 266, 142, 112, is(W, W, W, W), {n: 17, seed: 9})) + g({x: 180, y: 262, turn: is(-6, 0, -3, -7)}, shout(0, 42, countUp(String(value), soft(part(t, .4, .7))), 150, is(Y, Y, Y, P), {a: 'middle', fit: 210}))) + sparks(t, .6, 180, 264, 140, 14)) + slam(t, .8, 180, 356, tag(180, 334, unit, 27, {f: is(K, K, K, K)}))
    + range(n).map(i => { const x = 180 + (i - (n - 1) / 2) * step, y = 418; return pop(t, 1 + i * .12, x, y, starry(x, y, Math.min(24, step * .46), i < done ? is(Y, Y, Y, P) : is(blend(P, K, .35), A, W, W))); }).join('') + thrown(t, 1.7, tag(180, 454, next, 20, {room: 300}));
}});
