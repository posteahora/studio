// One word makes room for itself: its letters move apart until it is as wide as the line under it. For space, calm, time, slowly.
// Stands over the speaker. Props: say (one or two small words), word (one, 4 to 9 letters). times: when the word is said.
import {HAIR, LARGE, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {say: 'Leave some', word: 'space'};

export const mount = piece(defaults, {
  draw({shade, ups, clip, T, R, wide, fitted, come, ease, mix}, {say, word}, t) {
    const letters = [...word], o = {ls: 0}, z = fitted(word, LARGE, 300, o), all = letters.reduce((sum, c) => sum + wide(c, z, o), 0), open = ease(t, 1.1, 1.2), gap = (312 - all) / Math.max(1, letters.length - 1) * open; let x = 24;
    return shade() + ups(24, 392, say, WHITE, t, .3)
      + clip(0, 394, 360, 64, letters.map((c, i) => { const at = x; x += wide(c, z, o) + gap; return T(at, 446 + 64 * (1 - come(t, .6 + i * .03, .5)), c, z, WHITE, {ls: 0, fit: 0}); }).join(''))
      + R(24, 466, mix(all, 312, open) * ease(t, .5, .6), HAIR, WHITE);
  },
  beats: [.6],
}, {over: true});
