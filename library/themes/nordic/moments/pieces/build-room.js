// The room behind the speaker is put together from five strips. For a result, a project that comes together. Props: images (one of the user's own
// places), words (two or three). times: when it starts to come together, when the words are said.
import {HAIR, LARGE, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, person: true, says: true};
export const defaults = {images: [], words: 'It all fits'};

export const mount = piece(defaults, {
  draw({paper, live, person, clip, ph, R, shade, up, fade, bye, range, come, ease, part, clamp}, {words}, t, {left}) {
    const w = 72, back = 1 - clamp((left - .05) / .4);
    return paper() + fade(1 - ease(t, .1, .6), live()) + range(5).map(i => { const q = come(t, .75 + [2, 0, 3, 1, 4][i] * .24, .9), y = (i % 2 ? -640 : 640) * (1 - q); return q <= 0 ? '' : clip(i * w, 0, w + (q >= 1 ? .4 : -HAIR), 640, ph(0, 0, y, 360, 640)); }).join('') + (back > 0 ? fade(back, live()) : '') + person() + fade(bye(left), fade(part(t, 2, .5), shade()) + R(24, 424, 336 * ease(t, 2.1, .6), HAIR, WHITE) + up(24, 480, words, LARGE, WHITE, t, 2.3));
  },
  beats: [.75, 2.3],
}, {shot: true, stands: 4.4});
