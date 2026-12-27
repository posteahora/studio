// Three things in a column; a window with a picture goes down it and turns the one that is being said white. A full screen.
// Props: title, items (two or three, one or two words), images (one of the user's own). times: when each is said.
import {LARGE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {title: 'Take these away first', items: ['The table', 'The sofa', 'The curtain'], images: []};

export const mount = piece(defaults, {
  draw({paper, S, T, K, clip, cross, ph, come, ease, part, mix}, {title, items}, t) {
    const list = items.filter(Boolean), at = [.4, 1.5, 2.5], open = ease(t, .1, .7); let y = 130; list.forEach((_, i) => { if (i) y = mix(y, 130 + i * 110, ease(t, at[i], .6)); });
    return paper() + S(24, 99, title, K, 'start', part(t, .1, .4)) + cross(336 - 184 * open, y, 184 * open, 130, ph(0, -60, 20, 440, 560, 1, .4), c => list.map((s, i) => clip(0, 142 + i * 110, 360, 72, T(24, 200 + i * 110 + 90 * (1 - come(t, at[i] + .15, .6)), s, LARGE, c))).join(''));
  },
  beats: [.4, 1.5, 2.5],
});
