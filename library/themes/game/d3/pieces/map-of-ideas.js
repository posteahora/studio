// A map with four corners: where each idea stands between two pairs of ends, the best corner lit. A full screen.
// Props: title, ends [left, right, bottom, top], items [{label, x, y}] (two to five; x and y from 0 to 10). times: when each idea is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {title: 'What to film first', ends: ['slow', 'quick', 'few clients', 'many clients'], items: [{label: 'Vlog', x: 2, y: 3}, {label: 'Reviews', x: 7.5, y: 8}, {label: 'Trends', x: 8, y: 2.5}]};
const AT = [.7, 1.3, 1.9, 2.4, 2.8];

export const mount = shared(defaults, {beats: AT, draw(k, {title, ends, items}, t) {
  const {scene, over, heading, plate, R, D, N, W, S, Y, H, G, N2, N3, note, low, look, pop, badge, clamp, is, part, soft, blink, ink} = k, list = items.slice(0, 5), x0 = 28, w = 304, y0 = low(title) + 40, h = 458 - y0, own = i => (Number(list[i].x) || 0) > 5 && (Number(list[i].y) || 0) > 5, q = soft(part(t, .2, .5)), e = is(0, 10, 0, 6, 6);
  return scene(t, {calm: true}) + heading(t, title) + plate(x0, y0, w, h, look === 'mobile' ? k.S3 : N2) + R(x0 + w / 2, y0 + e, w / 2 - e, h / 2 - e, Y, 0, .26 * soft(part(t, .5, .4))) + k.range(5).map(i => R(x0 + w * (i + 1) / 6 - 1, y0 + e, 2, h - 2 * e, look === 'mobile' ? N : W, 0, .09) + R(x0 + e, y0 + h * (i + 1) / 6 - 1, w - 2 * e, 2, look === 'mobile' ? N : W, 0, .09)).join('')
    + D([[x0 + w / 2, y0 + h - e], [x0 + w / 2, y0 + e]], look === 'mobile' ? N : W, 4, q, {o: .8}) + D([[x0 + e, y0 + h / 2], [x0 + w - e, y0 + h / 2]], look === 'mobile' ? N : W, 4, q, {o: .8})
    + note(x0 + w / 2, y0 + 26, ends[3], 16, W, {a: 'middle', fit: 150}) + note(x0 + w / 2, y0 + h - 16, ends[2], 16, W, {a: 'middle', fit: 150}) + note(x0 + 2, y0 + h + is(32, 34, 32, 40, 32), ends[0], 19, W, {fit: 144}) + note(x0 + w - 2, y0 + h + is(32, 34, 32, 40, 32), ends[1], 19, W, {a: 'end', fit: 144})
    + list.map((e, i) => { const x = x0 + 34 + (w - 68) * clamp((Number(e.x) || 0) / 10), y = y0 + 46 + (h - 104) * (1 - clamp((Number(e.y) || 0) / 10)), good = own(i), room = 2 * Math.min(x - x0 - 4, x0 + w - 4 - x); return pop(t, AT[i], x, y, badge(x, y, good ? 15 : 12, good ? 'star' : '', good ? Y : [S, H, G, S, H][i]) + note(x, y + 36, e.label, 19, good ? Y : W, {a: 'middle', fit: Math.max(76, room)})); }).join('') + over();
}}, {exact: ['ends']});
