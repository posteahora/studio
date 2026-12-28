// Four windows with the user's work open behind the person, two on each side. Give the entry "behind": "around".
// Props: images (four of the user's own). times: when they start to open.
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, wraps: true, says: true};
export const defaults = {images: []};

const PLACES = [[8, 96, 86, 116], [266, 84, 86, 132], [-6, 232, 92, 120], [276, 238, 92, 124]];
export const mount = piece(defaults, {
  draw: ({clip, ph, ease}, _, t) => [PLACES.map(([x, y, w, h], i) => { const q = ease(t, .1 + i * .22, .6); return clip(x, i % 2 ? y + h * (1 - q) : y, w, h * q, ph(i, x, y, w, h, 1.2 - .12 * ease(t, .1, 3))); }).join(''), ''],
  beats: [.1],
}, {over: true, around: true});
