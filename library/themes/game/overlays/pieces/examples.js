// The person's own pictures as things found on the way: they open one after the other. Across the chest.
// Props: images (two or three), labels (may be left out). times: when each is said.
import {shared} from '../../parts.js';

export const meta = {duration: 3.8, live: true, over: true, tall: true};
export const defaults = {images: [], labels: []};
const AT = [.1, .55, 1];

export const mount = shared(defaults, {beats: AT, draw(k, {labels}, t) {
  const {plate, photo, clip, enter, range, M, ss, ink, part, soft, W, R, pop, prize, pictures, is, N, small} = k, n = Math.min(3, Math.max(2, pictures)), gap = 12, w = (312 - gap * (n - 1)) / n, named = labels.some(Boolean), h = named ? 118 : 96, y = 488 - h;
  return range(n).map(i => { const x = 24 + i * (w + gap), q = part(t, AT[i] + .28, .22), e = is(6, 11, 5, 7, 6); return enter(t, AT[i], plate(x, y, w, h) + (q > 0 ? clip(x + e, y + e, w - 2 * e, (named ? h - 26 : h) - 2 * e + (named ? 4 : 0), photo(i, x + e, y + e, w - 2 * e, (named ? h - 26 : h) - 2 * e + 4, 1.25 - .15 * soft(part(t, AT[i], 1.4))), is(0, 0, 0, 12, 0)) + (q < 1 ? R(x + e, y + e, w - 2 * e, h - 2 * e, W, 0, 1 - q) : '') : is(() => k.T(x + w / 2, y + h / 2 + 14, '?', 34, N, {a: 'middle'}), () => k.sprite('chest', x + w / 2, y + h / 2, 3.4), () => k.T(x + w / 2, y + h / 2 + 12, '?', 30, k.S, {a: 'middle'}), () => k.T(x + w / 2, y + h / 2 + 18, '?', 50, k.S, {a: 'middle'}), () => k.icon('lock', x + w / 2, y + h / 2, 30, k.Y))()) + (named && q > 0 ? M(x + w / 2, y + h - is(9, 13, 9, 10, 9), labels[i] ?? '', ss(16), ink.ink, {a: 'middle', fit: w - 14}) : ''), {x: x + w / 2, y: y + h / 2}); }).join('');
}}, {over: true});
