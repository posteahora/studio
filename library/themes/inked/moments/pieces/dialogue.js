// Someone asks, the speaker answers: the speaker in a panel, the two lines in balloons. A full screen.
// Props: who (who asks), question, answer. times: the question, the answer.
import {piece} from '../../kit.js';

export const meta = {duration: 4.6, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {who: 'Lucía asks', question: 'What if I have no time to film?', answer: 'Film once a week'};

export const mount = piece(defaults, {beats: [.3, 1.9], draw(k, {who, question, answer}, t) {
  const {is, scene, R, W, K, C, Y, P, D, pane, box, inWindow, rays, blend, focus, balloon, burst, wrap, words, small, big, mid, pop, slam, tag, opened, part} = k, q = wrap(question, 25, 220, 3, small), a = wrap(k.caps(answer), 31, 220, 2), win = [46, 62, 268, 262], b = 28 + q.rows.length * 12, frame = is([[40, 72], [322, 56], [314, 324], [46, 330]], box(...win), box(...win), [[52, 58], [326, 58], [308, 328], [34, 328]]), Q = 388;
  return scene(t, {cy: 190, calm: true, f: is(C, D)}) + opened(part(t, 0, .4), pane(frame, is(() => rays(180, 200, Y, blend(Y, W, .5), t), () => R(0, 0, 360, 640, C) + focus(180, 200, 100, 120, 56, W, t, .02), () => rays(180, 200, Y, blend(Y, W, .5), t), () => R(0, 0, 360, 640, W) + focus(180, 200, 100, 120, 80, K, t, .018))() + inWindow(...win, '', {z: .72})), {y: 60, h: 280}) + pop(t, .3, 60, 440, balloon(172, Q, 140, b, 34, Q + b + 34, W) + q.rows.map((r, i) => words(small, 172, Q + 2 + (i - (q.rows.length - 1) / 2) * q.size * 1.1 + mid(q.size), r, q.size, K, {a: 'middle', fit: 240})).join('')) + slam(t, .6, 100, Q - b, tag(98, Q - b - 6, who, 18, {f: is(P, Y, P, K), room: 170})) + slam(t, 1.9, 196, 474, burst(200, 474, 148, 14 + a.rows.length * 17, is(Y, Y, Y, P), {n: 21, seed: 8}) + a.rows.map((r, i) => words(big, 200, 474 + (i - (a.rows.length - 1) / 2) * a.size * 1.05 + mid(a.size), r, a.size, k.on(is(Y, Y, Y, P)), {a: 'middle', fit: 212})).join(''));
}}, {shot: true});
