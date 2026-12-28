// The picture stops like a paused game and a menu names two or three ways to go on; the pointer takes one. For a turn in the story.
// Props: title, items (two or three short lines), choice (the number taken, from 1). times: when it stops, when the choice falls.
import {shared} from '../../parts.js';

export const meta = {duration: 4.2, live: true, opens: true, freeze: [.4], says: true};
export const defaults = {title: 'Pause', items: ['Post every day', 'Post with a plan'], choice: 2};

export const mount = shared(defaults, {beats: [.4, 2], draw(k, {title, items, choice}, t, {left}) {
  const {live, over, R, N, W, Y, plate, M, T, ink, fs, ss, on, enter, part, bye, look, F, X, is, blink, caps, flash, pad} = k, list = items.slice(0, 3), n = list.length, o = part(t, .4, .2), h = 58, y0 = 482 - n * (h + 12), took = t > 2, at = took ? Number(choice) - 1 : Math.floor((t - .6) / .4) % n;
  return live() + (t < .4 ? '' : bye(left, R(0, 0, 360, 640, N, 0, .5 * o) + R(24, 88, 13, 42, W) + R(46, 88, 13, 42, W) + X(74, is(121, 126, 121, 124, 126), title, fs(40), W, {fit: 250}) + list.map((s, i) => enter(t, .5 + i * .1, plate(40, y0 + i * (h + 12), 292, h, i === at ? Y : undefined) + (i === at ? F([[14, y0 + i * (h + 12) + h / 2 - 11], [32, y0 + i * (h + 12) + h / 2], [14, y0 + i * (h + 12) + h / 2 + 11]], Y, {stroke: N, sw: 6, under: true}) : '') + M(40 + pad, y0 + i * (h + 12) + h / 2 + ss(24) * is(.5, .3, .5, .36, .36), s, ss(24), i === at ? on(Y) : ink.ink, {fit: 292 - 2 * pad}), {y: y0 + i * 70 + 30})).join('')) + flash(t, .4, .5)) + (took && t < 2.3 && blink(t, 8) ? R(0, 0, 360, 640, W, 0, .12) : '') + over();
}}, {shot: true, stands: 4.2, stops: [.4]});
