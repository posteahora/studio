// Two to four steps, each with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {glide, make, part, range} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};

export const mount = make({defaults, beats: [.3, 1.1, 1.9, 2.7], draw: {glass(k, p, t) {
  const n = Math.min(4, p.items.length), h = n > 3 ? 98 : 126, at = p.items.slice(0, n).reduce((m, _, i) => t >= .3 + i * .8 ? i : m, 0); return k.behind(range(at + 1).map(i => k.g({o: i ? glide(part(t, .3 + i * .8, .5)) : 1}, k.photo(i, 0, 0, 360, 640, 1.06))).join('')) + p.items.slice(0, n).map((s, i) => { const y = 100 + i * h; return k.in(t, .3 + i * .8, k.pane(24, y, 312, h - 14, 26) + k.app(42, y + (h - 14) / 2 - 27, 54, i, i + 1) + k.head(112, y + (h - 14) / 2 + 9 - (k.wrap(s, 25, 206, 2).rows.length - 1) * 14, s, 25, k.K, {room: 206}), i); }).join('');
}, lock(k, p, t) {
  const n = Math.min(4, p.items.length), h = n > 3 ? 96 : 116; return k.full(0, t) + p.items.slice(0, n).map((s, i) => { const y = 104 + i * h; return k.in(t, .3 + i * .8, k.pane(24, y, 312, h - 12, 24) + k.clip(36, y + 12, h - 36, h - 36, k.photo(i, 36, y + 12, h - 36, h - 36), 14) + k.head(h + 14, y + (h - 12) / 2 + 9 - (k.wrap(s, 25, 300 - h, 2).rows.length - 1) * 14, s, 25, k.K, {room: 300 - h}), i); }).join('') + k.dock(t);
}, settings(k, p, t) {
  const n = Math.min(4, p.items.length), h = Math.min(104, 396 / n), H = n * h; return k.R(0, 0, 360, 640, k.G) + k.group(20, 92, 320, H) + p.items.slice(0, n).map((s, i) => { const y = 92 + i * h, a = .3 + i * .8, q = part(t, a + .35, .3); return k.in(t, a, k.app(36, y + h / 2 - 24, 48, i, i + 1) + k.head(98, y + h / 2 + 8 - (k.wrap(s, 24, 182, 2).rows.length - 1) * 13, s, 24, k.K, {room: 182}) + (i < n - 1 ? k.R(98, y + h, 242, 1, k.L) : ''), i) + (q > 0 ? k.pop(t, a + .35, 312, y + h / 2, k.O(312, y + h / 2, 14, k.Q) + k.tick(312, y + h / 2, 14, q, '#FFFFFF')) : ''); }).join('') + k.clip(20, 108 + H, 320, 700, k.shown(t, .3, 0, 20, 108 + H, 320, 560 - H), 20);
}}});
