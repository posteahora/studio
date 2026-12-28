// The shot becomes the cover of a magazine: a large thin title behind the head, two lines at the foot. Props: title (up to six letters), rows (two).
// times: when the title is said, when the rows are.
import {WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, person: true, says: true};
export const defaults = {title: 'Home', rows: ['Fewer things,', 'more space']};

export const mount = piece(defaults, {
  draw({paper, live, person, clip, G, R, T, up, shade, shadow, night, fitted, headTop, fade, bye, stay, part, mix, clamp}, {title, rows}, t, {left}) {
    const q = stay(t, .2, .9, left), s = mix(1, .74, q), x = 47 * q, y = 72 * q, h = mix(640, 410, q), down = clamp(118 - headTop, 0, 90) * q, o = bye(left), z = fitted(title, 142, 300), foot = 410 / .74;
    return paper() + (q > 0 ? shadow(x, y, 360 * s, h, .3 * q) : '') + clip(x, y, 360 * s, h, G({x, y, s}, live(0, down) + R(0, 0, 360, 640, night, .14 * q) + T(180, clamp(headTop + down + 24, 128, 170), title, z, WHITE, {a: 'middle', fit: 0, o: part(t, .9, .5) * o}) + person(0, down) + fade(o, G({y: foot - 560}, shade(380, .5 * q)) + up(20, foot - 62, rows[0], 38, WHITE, t, 1.4, {fit: 295}) + up(20, foot - 24, rows[1], 38, WHITE, t, 1.55, {fit: 295}))));
  },
  beats: [.9, 1.4],
}, {shot: true, stands: 4.4});
