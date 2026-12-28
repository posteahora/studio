// A prize draw: what is given, what to do for it and when the winner is named. A full screen.
// Props: title, items (two or three things to do), note (the date; may be left out), images (the prize). times: when each thing is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.6, live: true, says: true};
export const defaults = {title: 'We give one away', items: ['Follow the page', 'Tag a friend', 'Save this reel'], note: 'winner on Friday', images: []};
const AT = [1, 1.6, 2.2];

export const mount = shared(defaults, {beats: AT, draw(k, {title, items, note: when}, t) {
  const {scene, over, heading, shown, badge, X, T, M, fs, ss, low, pop, slide, enter, said, W, Y, S, H, G, g, land, part, soft, confetti, prize, is, icon, note, plate, ink, mid, small, rays, look} = k, list = items.slice(0, 3), n = list.length, y0 = low(title) + 30, foot = when ? 446 : 492, step = 41, y1 = foot - n * step, h = Math.max(70, y1 - y0 - 24);
  return scene(t) + heading(t, title) + pop(t, .35, 180, y0 + h / 2, shown(0, 70, y0, 220, h, 1.2 - .15 * soft(part(t, .3, 3)))) + pop(t, .7, 288, y0 + 4, prize(288, y0 + 4, 1.6, t)) + pop(t, .8, 72, y0 + h - 4, prize(72, y0 + h - 4, 1.2, t, 1)) + confetti(t, .5, 180, y0 + 20, 30)
    + plate(28, y1 - 10, 304, n * step + 16) + list.map((s, i) => { const y = y1 + step * (i + .5) - 2, on = t > AT[i]; return (on ? pop(t, AT[i], 58, y, badge(58, y, 13, 'check', G)) : badge(58, y, 9, '', k.Q)) + slide(t, AT[i], 24, 0, M(88, y + mid(ss(23)), s, ss(23), ink.ink, {fit: 226})); }).join('') + (when ? enter(t, AT[n - 1] + .6, said(180, foot + 14, when, fs(22), {f: Y, room: 304, h: 40}), {y: foot + 30}) : '') + over();
}});
