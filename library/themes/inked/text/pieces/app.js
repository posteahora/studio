// A program or a site on the screen of a phone, and what it does. A full screen.
// Props: images (one: its screen), title, items (two or three, one to three words each). times: each thing it does.
import {piece} from '../../kit.js';

export const meta = {duration: 4.6, live: true, says: true};
export const defaults = {images: [], title: 'An app for your menu', items: ['Take a photo', 'Set the price', 'Share the link']};

export const mount = piece(defaults, {beats: [.8, 1.6, 2.4], draw(k, {title, items}, t) {
  const {is, look, scene, heading, low, thrown, slam, g, R, K, W, Y, P, C, clip, art, tag, mark, part, badge, line, balloon, blend} = k, top = low(title) + 20, w = 150, h = Math.min(330, 492 - top), list = items.slice(0, 3), x = 30, gap = (h - 40) / list.length;
  const phone = g({x: x + w / 2, y: top + h / 2, turn: is(-5, 0, -3, -5)}, R(-w / 2 + 7, -h / 2 + 9, w, h, K, 24, look === 'half' ? .3 : 1) + R(-w / 2, -h / 2, w, h, K, 24) + R(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, is(W, W, W, W), 21) + clip(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, art(0, -w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 1.04 + .05 * part(t, 0, 4), is('colour', 'own', 'colour', 'own')), 16) + R(-20, -h / 2 + 14, 40, 9, K, 5));
  return scene(t, {cy: top + h / 2, cx: 110, f: is(C, C)}) + heading(t, title) + thrown(t, .15, phone, {dx: 0, dy: 420}) + list.map((s, i) => { const y = top + 26 + i * gap, a = .8 + i * .8, cx = 254 + is(i % 2 * 8, 0, i % 2 * -8, -i * 6); return line([[x + w + 2, y + 24], [cx - 50, y + 22]], K, 4, part(t, a, .15)) + slam(t, a + .08, cx, y + 22, tag(cx, y, s, 23, {f: [is(W, W, W, W), Y, is(P, W, W, P)][i], room: 152, h: 46})); }).join('');
}});
