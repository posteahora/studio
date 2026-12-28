// An app or a site on a phone, with what it does beside it. A full screen.
// Props: title, items (two or three short things), images (a picture of the screen). times: when each thing is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, says: true};
export const defaults = {title: 'An app for your menu', items: ['Take a photo', 'Set the price', 'Share the link'], images: []};
const AT = [.7, 1.4, 2.1];

export const mount = shared(defaults, {beats: AT, draw(k, {title, items}, t) {
  const {scene, over, heading, R, N, W, S, S3, H, G, L, badge, lines, X, note, photo, clip, low, pop, slide, part, soft, g, is, D, look, land, wrap, small, prize, ss} = k, list = items.slice(0, 3), n = list.length, y0 = low(title) + 30, h = 492 - y0, w = Math.min(154, h * .56), x = 34, r = is(8, 8, 0, 24, 14), step = h / Math.max(1, n), up = soft(part(t, .1, .5)), x1 = x + w + 24, room = 334 - x1;
  return scene(t, {calm: true}) + heading(t, title) + g({y: 380 * (1 - up)}, R(x - 9, y0 - 9, w + 18, h + 18, N, r + 9) + R(x - 5, y0 - 5, w + 10, h + 10, is(L, L, S, W, k.N3), r + 5) + R(x, y0, w, h, N, r) + clip(x, y0, w, h, photo(0, x, y0, w, h, 1.12 - .1 * soft(part(t, .3, 3))), r) + R(x + w / 2 - 22, y0 + 8, 44, 9, N, 5))
    + list.map((s, i) => { const y = y0 + step * (i + .5), rows = wrap(s, ss(22), room, 2, small); return D([[x + w + 6, y - 28], [x1 + 2, y - 28]], W, 3, part(t, AT[i] - .1, .2), {o: .8}) + pop(t, AT[i], x1 + 14, y - 28, badge(x1 + 14, y - 28, 14, i + 1, [S, H, G][i])) + slide(t, AT[i] + .08, 40, 0, lines(X, x1, y + 12 + (rows.rows.length > 1 ? 0 : 4), s, ss(22), W, {room, most: 2, face: small, e: 4, lead: is(1.5, .98, 1.5, 1.12, 1.12)})); }).join('') + over();
}});
