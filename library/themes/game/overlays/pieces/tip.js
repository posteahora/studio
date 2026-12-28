// A piece of advice typed out in a window, as a character of the game would give it. Under the face.
// Props: title (one or two words), text (up to twelve words).
import {shared} from '../../parts.js';

export const meta = {duration: 4, live: true, over: true, tall: true, says: true};
export const defaults = {title: 'Tip', text: 'Film by the window: the light is free'};

export const mount = shared(defaults, {draw(k, {title, text}, t) {
  const {plate, badge, lines, M, ink, ss, enter, small, pad, wrap, Y, blink, F, is} = k, z = ss(23), lead = is(1.5, .98, 1.5, 1.08, 1.12), w = wrap(text, z, 300 - 2 * pad - 52, 3, small), h = Math.max(84, 46 + w.rows.length * w.size * lead), y = 488 - h, x = 24 + pad;
  return enter(t, 0, plate(24, y, 312, h) + badge(x + 20, y + h / 2, 20, 'idea', Y) + M(x + 56, y + 28, title, ss(17), ink.hot, {fit: 200}) + lines(M, x + 56, y + 32 + w.size * 1.02, text, z, ink.ink, {room: 300 - 2 * pad - 52, most: 3, lead, q: (t - .3) * 1.1}) + (t > 1.4 && blink(t) ? F([[312, y + h - 16], [324, y + h - 16], [318, y + h - 8]], ink.hot) : ''), {y: y + h / 2});
}}, {over: true});
