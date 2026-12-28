// The opening line: words rise from the two sides of a hairline, one by one, and leave the same way. Stands over the speaker.
// Props: lines (two, one to three words each). times: when each line is said.
import {HAIR, LARGE, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {lines: ['Fewer things,', 'more space']};

export const mount = piece(defaults, {
  draw({clip, shade, T, R, row, come, ease, glide, clamp}, {lines}, t, {left}) {
    const away = glide(clamp((.62 - left) / .5)), line = ease(t, .1, .7), gone = glide(clamp((.4 - left) / .36));
    const words = (s, y, a) => { const {z, words: list} = row(s, 24, LARGE, 260); return clip(0, y - 57, 360, 66, list.map((w, i) => T(w.x, y - 62 * (1 - come(t, a + i * .22, .6)) - 62 * away, w.s, z, WHITE, {fit: 0})).join('')); };
    return shade() + words(lines[0], 432, .6) + words(lines[1], 490, 1.25) + R(24 + 336 * gone, 376, 336 * (line - gone), HAIR, WHITE);
  },
  beats: [.6, 1.25],
}, {over: true, leaves: true});
