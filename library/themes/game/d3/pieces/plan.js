// A plan in time: three to five milestones on one way, with their dates. A full screen.
// Props: title, items [{label, value}] (value is the date or the length: "Mon", "2 weeks"). times: when each is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'Your first month', items: [{label: 'One reel', value: 'Week 1'}, {label: 'Three reels', value: 'Week 2'}, {label: 'First client', value: 'Week 4'}]};
const AT = [.5, 1.2, 1.9, 2.5, 3];

export const mount = shared(defaults, {beats: AT, draw(k, {title, items}, t) {
  const {scene, over, heading, D, N, Y, S, H, G, W, B, badge, T, M, X, note, fs, ease, pop, slide, low, look, prize, along, is, part, confetti} = k, list = items.slice(0, 5), n = list.length, y0 = low(title) + 62, gap = (462 - y0) / Math.max(1, n - 1), x = 62, pts = list.map((_, i) => [x, y0 + i * gap]), reach = AT.slice(0, n).reduce((q, a, i) => i ? q + ease(t, a - .35, .4) / (n - 1) : q, 0), line = [[x, y0 - 34], ...pts], dash = look === 'quest' ? {dash: [11, 11]} : look === 'arcade' ? {dash: [8, 6]} : {}, [, hy] = along(pts, reach);
  return scene(t, {calm: true}) + heading(t, title) + D([[x, y0], [x, y0 + gap * (n - 1)]], N, 15, 1, {o: look === 'quest' ? 0 : .8}) + D([[x, y0], [x, y0 + gap * (n - 1)]], look === 'quest' ? B : Y, 8, reach, dash) + list.map((e, i) => pop(t, AT[i], x, y0 + i * gap, badge(x, y0 + i * gap, 20, i === n - 1 ? 'star' : i + 1, i === n - 1 ? Y : [S, H, G, S][i])) + slide(t, AT[i] + .08, 40, 0, X(106, y0 + i * gap + 2, e.label, fs(30), W, {fit: 226, e: 5}) + note(106, y0 + i * gap + 30, e.value, 20, look === 'platformer' || look === 'arcade' || look === 'world' ? Y : k.S3, {fit: 220}))).join('') + confetti(t, AT[n - 1] + .2, x, y0 + gap * (n - 1), 22) + over();
}});
