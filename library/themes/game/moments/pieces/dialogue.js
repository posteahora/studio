// A question from the comments in a box of dialogue, typed out letter by letter, while the speaker listens above. For questions and answers.
// Props: who, question, answer (a few words, may be left out). times: when the question starts, when the answer is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.6, live: true, opens: true, says: true};
export const defaults = {who: 'Lucía asks', question: 'What if I have no time to film?', answer: 'Film once a week'};

export const mount = shared(defaults, {beats: [.4, 2.6], draw(k, {who, question, answer}, t, {left}) {
  const {scene, over, frame, room, stay, bye, plate, T, M, wrap, is, ink, slide, typed, enter, said, fs, ss, badge, blink, F, on, Y, pad, small, wide} = k, q = stay(t, .05, .5, left), [x, y, w, h] = room([54, 80, 252, 232], q), z = ss(25), rows = wrap(question, z, 304 - 2 * pad, 2, small), lead = is(1.55, .98, 1.55, 1.2, 1.16) * rows.size; let seen = 0;
  return scene(t, {calm: true}) + frame(x, y, w, h, q) + bye(left, slide(t, .3, 0, 60, plate(28, 344, 304, 92) + said(Math.max(98, 46 + wide(who, ss(20), small) / 2), 322, who, ss(20), {f: Y, h: 34, room: 230, face: small}) + rows.rows.map((s, i) => { const part = typed(s, t, .5 + seen / 26); seen += s.length; return M(28 + pad, 344 + is(46, 44, 46, 42, 42) + i * lead, part, rows.size, ink.ink, {of: s}); }).join('')) + (answer ? enter(t, 2.6, said(180, 452, answer, fs(24), {h: 44}), {y: 474}) : '')) + over();
}}, {shot: true, stands: 4.6});
