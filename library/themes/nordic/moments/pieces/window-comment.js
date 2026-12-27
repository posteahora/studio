// The ask: comment one word. The speaker stands in a window and the word is typed over its edge, very large. For the end of a video and
// only where a comment really brings something. Props: say, word (one), get (what they receive). times: the word, what they get.
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {say: 'Comment', word: 'wall', get: 'and I send you the plan'};

export const mount = piece(defaults, {
  draw({paper, me, S, T, R, K, night, cross, ups, wide, fitted, ease, part, clamp}, {say, word, get}, t) {
    const w = 232 * ease(t, .1, .9), x = 220 - w / 2, z = fitted(word, 84, 300), typed = word.slice(0, Math.ceil(word.length * clamp((t - 1.1) / .7))), on = t < 2 || Math.floor((t - 2) / .45) % 2;
    const row = c => S(24, 320, say, c, 'start', part(t, .8, .4)) + T(24, 396, typed, z, c, {fit: 0}) + (t > 1 && on ? R(29 + wide(typed, z), 332, HAIR, 72, c) : '');
    return paper() + cross(x, 84, w, 330, me(104, 84, 232, 330) + R(x, 330, w, 84, night, .38), row) + ups(104, 446, get, K, t, 2.1, 'start', {fit: 236});
  },
  beats: [1.1, 2.1],
}, {shot: true});
