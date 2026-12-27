// Three short things, one under another between two lines: the lower line gives way to each, and what has been said goes quiet.
// A full screen. Props: title, items (two or three, one or two words). times: when each is said.
import {HAIR, LARGE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {title: 'Take these away first', items: ['The table', 'The sofa', 'The curtain'], ground: 'soft'};

export const mount = piece(defaults, {
  draw({paper, line, ups, clip, T, R, K, ease, part, mix}, {title, items}, t) {
    const list = items.filter(Boolean), at = [.7, 1.6, 2.5]; let y = 232; list.forEach((_, i) => { y = mix(y, 304 + i * 66, ease(t, at[i], .55)); });
    return paper() + ups(24, 220, title, K, t, .35) + R(24, 232, 336 * ease(t, .1, .7), HAIR, K, .25)
      + clip(0, 234, 360, y - 234, list.map((s, i) => T(24, 289 + i * 66, s, LARGE, K, {o: 1 - .55 * (i < list.length - 1 ? part(t, at[i + 1], .3) : 0)})).join('')) + line(y, ease(t, .1, .7), K);
  },
  beats: [.7, 1.6, 2.5],
}, {ground: 'soft'});
