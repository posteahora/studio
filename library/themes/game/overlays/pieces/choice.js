// The viewer is asked, and two answers wait. Under the face.
// Props: question, answers (two, one or two words).
import {shared} from '../../parts.js';

export const meta = {duration: 3.8, live: true, over: true, tall: true, says: true};
export const defaults = {question: 'Do you film yourself?', answers: ['Yes', 'Not yet']};

export const mount = shared(defaults, {draw(k, {question, answers}, t) {
  const {plate, M, T, lines, ink, fs, ss, enter, Y, S, H, on, blink, F, W, is, look, badge, wide} = k, z = ss(25), at = t < 1.4 ? -1 : Math.floor((t - 1.4) / .7) % 2;
  return enter(t, 0, plate(24, 384, 312, 44) + M(180, 406 + z * .36, question, z, ink.ink, {a: 'middle', fit: 284}), {y: 406}) + answers.slice(0, 2).map((s, i) => { const x = i ? 186 : 24, on1 = at === i; return enter(t, .5 + i * .18, plate(x, 442, 150, 46, on1 ? Y : i ? is(k.S3, k.N3, k.N2, k.S3, k.N2) : undefined) + (on1 && k.pixels ? k.px(['x...', 'xx..', 'xxx.', 'xx..', 'x...'], x + 12, 458, 3.2, {x: on(Y)}) : '') + T(x + 78, 465 + fs(24) * is(.5, .3, .5, .36, .35), s, fs(24), on1 ? on(Y) : i && look === 'platformer' || i && look === 'mobile' ? k.N : ink.ink, {a: 'middle', fit: 106}), {x: x + 75, y: 465}); }).join('');
}}, {over: true, exact: ['answers']});
