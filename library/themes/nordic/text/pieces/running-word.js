// One word larger than the frame runs through it and turns white in the window it crosses. For a mood, a name, a chapter.
// A full screen. Props: word (one, 5 to 12 letters), images (one of the user's own). times: when the word is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {word: 'slowly', images: []};

export const mount = piece(defaults, {
  draw({paper, T, cross, ph, wide, ease, part, mix}, {word}, t) {
    const o = {ls: -.05}, x = mix(370, -wide(word, 190, o) - 10, part(t, .3, 3.7)), high = 430 * ease(t, .1, .8);
    return paper() + cross(104, 299 - high / 2, 176, high, ph(0, 104, 84, 176, 430, 1, .34), c => T(x, 345, word, 190, c, {ls: -.05, fit: 0}));
  },
  beats: [.3],
});
