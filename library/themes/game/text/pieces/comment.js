// A viewer's comment that the speaker answers. It stands on the picture, over the chest.
// Props: name (may be left out), text (up to twelve words).
import {piece} from '../../kit.js';

export const meta = {duration: 4, live: true, over: true, tall: true, says: true};
export const defaults = {name: 'Vera', text: 'And if I have no camera?'};
const initial = name => ([...String(name ?? '').trim()][0] ?? '?').toUpperCase();

export const mount = piece(defaults, {
  platformer: {
    draw(k, {name, text}, t) {
      const {block, S3, Y, N, T, M, lines, wrap, small, hop, px, sized, W, R, typed} = k, w = wrap(text, 19, 250, 3, small), h = 46 + w.rows.length * w.size * 1.5, y = 474 - h;
      return hop(t, .1, block(34, y, 292, h, W) + R(74, y + h, 26, 8, W) + R(74, y + h + 8, 14, 8, W) + R(70, y + h + 4, 4, 14, N) + R(100, y + h + 4, 4, 6, N) + R(88, y + h + 8, 12, 4, N) + R(74, y + h + 16, 14, 4, N) + (name ? block(46, y - 16, k.wide(name, 14, small) + 24, 30, Y, 3) + M(59, y + 6, name, 14, N, {fit: 200}) : '') + lines(M, 54, y + 40, text, 19, N, {room: 250, most: 3, q: (t - .3) * 1.4}));
    },
  },
  quest: {
    draw(k, {name, text}, t) {
      const {win, lines, M, Y, W, N2, sprite, slide, blink, px, wrap, small, T, R, N3} = k, w = wrap(text, 37, 206, 3, small), h = Math.max(104, 54 + w.rows.length * w.size * .98), y = 488 - h;
      return slide(t, .05, 0, 120, win(20, y, 320, h) + R(38, y + 20, 64, 64, N3) + T(71, y + 70, initial(name), 62, Y, {a: 'middle'}) + (name ? M(118, y + 34, name, 26, Y, {fit: 200}) : '') + lines(M, 118, y + 64, text, 37, W, {room: 206, most: 3, lead: .98, q: (t - .3) * 1.4}) + (t > 1.2 && blink(t) ? px(['xxxxx', '.xxx.', '..x..'], 300, y + h - 26, 3.4, {x: Y}) : ''));
    },
  },
  arcade: {
    draw(k, {name, text}, t) {
      const {R, N, N2, S, Y, W, lines, M, slide, blink, wrap, small, scan, clip} = k, w = wrap(text.toUpperCase(), 18, 272, 3, small), h = 62 + w.rows.length * w.size * 1.55, y = 486 - h;
      return slide(t, .05, -360, 0, R(20, y, 320, h, N) + R(20, y, 320, 34, S) + M(34, y + 24, (name || '1UP').toUpperCase(), 15, N, {fit: 200}) + (blink(t) ? R(306, y + 11, 12, 12, N) : '') + lines(M, 36, y + 64, text.toUpperCase(), 18, W, {room: 272, most: 3, q: (t - .3) * 1.4}) + clip(20, y, 320, h, scan(.12)));
    },
  },
  mobile: {
    draw(k, {name, text}, t) {
      const {R, N, W, H, S, orb, X, M, lines, wrap, small, pop, F, T} = k, w = wrap(text, 32, 206, 3, small), h = Math.max(104, 58 + w.rows.length * w.size * 1.04), y = 478 - h;
      return pop(t, .05, 90, 478, R(23, y - 5, 314, h + 14, N, 30) + F([[70, y + h], [112, y + h], [74, y + h + 28]], W, {stroke: N, sw: 10, under: true}) + R(28, y, 304, h, W, 25) + orb(72, y + 48, 27, S) + T(72, y + 60, initial(name), 34, W, {a: 'middle', stroke: N, sw: 3}) + (name ? M(114, y + 34, name, 20, k.shaded(S), {fit: 200}) : '') + lines(M, 114, y + (name ? 68 : 46), text, 32, N, {room: 200, most: 3, lead: 1.04}));
    },
  },
  world: {
    draw(k, {name, text}, t) {
      const {R, N, Y, W, S3, lines, M, T, wrap, big, ease, clip, icon, slide} = k, w = wrap(text, 42, 280, 3), h = 58 + w.rows.length * w.size, y = 486 - h, q = ease(t, .05, .35);
      return clip(0, y, 360 * q, h, R(20, y, 320, h, N, 0, .92) + R(20, y, 6, h, Y) + icon('chat', 52, y + 25, 22, Y) + M(72, y + 32, name || '', 20, Y, {fit: 220}) + slide(t, .25, -40, 0, lines(T, 40, y + 76, text, 42, W, {room: 284, most: 3, lead: 1})));
    },
  },
}, {over: true});
