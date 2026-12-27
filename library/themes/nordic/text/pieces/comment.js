// The ask: comment one word. It is typed under the line, with a caret that goes on blinking. Stands over the speaker, for the end of a
// video and only where a comment really brings something. Props: say, word (one), get (what they receive, two to four words).
// times: when the word is said, when what they get is said.
import {HAIR, LARGE, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {say: 'Comment', word: 'wall', get: 'and I send you the plan'};

export const mount = piece(defaults, {
  draw({shade, line, ups, T, R, wide, fitted, ease, clamp}, {say, word, get}, t) {
    const z = fitted(word, LARGE, 300), typed = word.slice(0, Math.ceil(word.length * clamp((t - .95) / .7))), on = t < 1.7 || Math.floor((t - 1.7) / .45) % 2;
    return shade() + ups(24, 420, say, WHITE, t, .45, 'start', {fit: 140}) + ups(336, 420, get, WHITE, t, 1.9, 'end', {fit: 296 - Math.min(140, wide(say, 20, {w: 400, ls: -.01}))}) + line(432, ease(t, .1, .7), WHITE)
      + T(24, 488, typed, z, WHITE, {fit: 0}) + (t > .8 && on ? R(27 + wide(typed, z), 447, HAIR, 46, WHITE) : '');
  },
  beats: [.95, 1.9],
}, {over: true});
