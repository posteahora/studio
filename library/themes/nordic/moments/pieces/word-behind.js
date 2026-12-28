// One thin, very large word passes behind the head and stays there. Props: word (up to seven letters), note (a line under the picture).
// times: when the word is said, when the note is.
import {WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, person: true, says: true};
export const defaults = {word: 'Calm', note: 'is what a home needs'};

export const mount = piece(defaults, {
  draw({live, person, R, T, night, shade, ups, fade, bye, wide, headTop, stay, come, part, mix, clamp}, {word, note}, t, {left}) {
    const dy = clamp(176 - headTop, 0, 130) * stay(t, .1, .8, left), z = Math.min(124, 124 * 268 / wide(word, 124, {w: 200})), x = mix(380, 158 - wide(word, z, {w: 200}) / 2, come(t, .5, 1.5)), o = bye(left);
    return live(0, dy) + R(0, 0, 360, 640, night, .16 * part(t, .3, .6) * o) + T(x, clamp(headTop + clamp(176 - headTop, 0, 130) + 34, 180, 330), word, z, WHITE, {w: 200, fit: 0, o}) + person(0, dy) + fade(o, shade(400) + ups(24, 470, note, WHITE, t, 1.8));
  },
  beats: [.8, 1.8],
}, {shot: true, stands: 4.4});
