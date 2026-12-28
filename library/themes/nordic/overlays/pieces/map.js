// A window with a map comes to rest on the place, its address on the sheet beside it. The blocks are drawn, not a real map.
// Props: place, note (opening hours, how to get there). times: when the address is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {place: 'Elm St, 12', note: 'open until nine'};

export const mount = piece(defaults, {
  draw({card, G, R, O, T, small, K, M, cell, pale, A, come, ease, mix, range}, {place, note}, t, {t: now}) {
    const x = 24, y = 384, w = 140, h = 108, pin = come(t, 1.2, .4), blocks = range(6).flatMap(r => range(7).map(c => r === 2 && c === 3 || r === 4 && c === 1 ? '' : R(x + (c - 1) * 32 + (r % 2 ? 0 : 6), y + (r - 1) * 28, 27, 23, (r + c) % 4 ? cell : A))).join('');
    return card(x, y, w, h, ease(t, .1, .6), G({at: [x + w / 2, y + h / 2], s: mix(1.5, 1, ease(t, .1, 1.6)), turn: -9}, blocks) + O(x + w / 2, y + h / 2, (8 + 10 * (now > 1.6 ? Math.max(0, Math.sin((now - 1.6) * 3.4)) : 0)) * pin, M, .2) + O(x + w / 2, y + h / 2, 8 * pin, M))
      + card(x + w, y + 38, 172, h - 38, ease(t, .7, .45), T(x + w + 14, y + 74, place, 28, K, {fit: 148}) + small(x + w + 14, y + 97, note, K, 'start', 1, 16));
  },
  beats: [.7],
}, {over: true});
