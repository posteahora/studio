// A picture that fills the screen as high as the share is, with a giant number that turns white where the picture reaches it.
// Props: title, value (0 to 100), note, images (one of the user's own). times: when the number is said.
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'Clients who come back', value: 68, note: 'out of 100', images: []};

export const mount = piece(defaults, {
  draw({paper, cross, ph, S, T, ease, part, clamp}, {title, value, note}, t) {
    const v = clamp(value, 0, 100), q = ease(t, .4, 1.7), high = 640 * v / 100 * q;
    return paper() + cross(0, 640 - high, 360, high, ph(0, 0, 0, 360, 640, 1, .45), c => S(24, 112, title, c, 'start', part(t, .1, .4)) + T(14, 390, String(Math.round(v * q)), 210, c, {w: 200, ls: -.05, o: part(t, .3, .3), fit: 332}) + S(26, 432, note, c, 'start', part(t, .5, .4)));
  },
  beats: [.4],
});
