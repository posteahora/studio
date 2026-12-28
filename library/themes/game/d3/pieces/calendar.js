// Days in a row on the page of a month: how many of them are done. A full screen.
// Props: title, value (days done), of (days of the month, 28 to 31), label (what was done; stands beside the figure). times: when the count starts.
import {shared} from '../../parts.js';

export const meta = {duration: 4, live: true, opens: true, says: true};
export const defaults = {title: 'A month without gaps', value: 18, of: 30, label: 'days with a post'};

export const mount = shared(defaults, {beats: [.5], draw(k, {title, value, of, label}, t) {
  const {scene, over, heading, plate, range, R, O, g, badge, prize, X, note, M, low, look, land, part, slide, fs, Y, W, N2, N3, Q, S3, is, lines, ink, ss} = k, days = Math.max(7, Math.min(31, Math.round(Number(of) || 30))), done = Math.max(0, Math.min(days, Math.round(Number(value) || 0))), u = 42, rows = Math.ceil(days / 7), y0 = low(title) + 40, h = Math.min(40, (440 - y0) / rows), each = 1.7 / Math.max(1, done), now = Math.min(done, Math.max(0, Math.floor((t - .5) / each) + 1));
  return scene(t, {calm: true}) + heading(t, title) + plate(24, y0 - 9, 312, rows * h + 18, look === 'mobile' ? S3 : N2) + range(days).map(i => { const x = 33 + u * (i % 7) + u / 2, y = y0 + h * (Math.floor(i / 7) + .5), q = i < done ? part(t, .5 + i * each, .28) : 0, last = i === done - 1; return (look === 'mobile' ? O(x, y, 11, W, {o: .55}) : R(x - 11, y - 11, 22, 22, N3)) + (q > 0 ? g({at: [x, y], s: Math.max(.01, land(q))}, last ? prize(x, y, .84, t) : badge(x, y, is(11, 11, 12, 11, 10), 'check', Y)) : ''); }).join('')
    + slide(t, .4, -40, 0, X(28, 490, `${now}`, fs(58), look === 'arcade' ? Y : W, {of: `${done}`, fit: 110, e: 6})) + slide(t, .5, 40, 0, note(28 + k.wide(`${done}`, fs(58)) + 18, 486, label, 22, W, {fit: 286 - k.wide(`${done}`, fs(58))})) + over();
}});
