// The light behind the speaker goes from morning to evening with the hours on a line. For "all day long", opening hours, a working day.
// Props: from, to (hours, 0 to 24), note. times: when the day starts, when it is over.
import {HAIR, LARGE, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, person: true, says: true};
export const defaults = {from: 8, to: 22, note: 'a whole day'};

export const mount = piece(defaults, {
  draw({live, person, R, O, shade, up, ups, fade, bye, night, ease, mix, clamp}, {from, to, note}, t, {left}) {
    const q = ease(t, .4, 3), h = mix(from, to, q), a = Math.PI * (1 - clamp((h - 7) / 14)), dark = clamp((h - 16.5) / 4.5), dawn = clamp((10.5 - h) / 3), gone = clamp((left - .05) / .5);
    return live() + fade(gone, R(0, 0, 360, 640, '#F3D9A8', .34 * dawn) + R(0, 0, 360, 640, '#D9A06E', .3 * Math.max(0, 1 - Math.abs(h - 18.3) / 2.2)) + R(0, 0, 360, 640, night, .66 * dark) + O(180 + 150 * Math.cos(a), 300 - 205 * Math.sin(a), 17, WHITE, clamp((21.4 - h) / 1.2))) + person()
      + fade(bye(left), shade() + R(24, 432, 260, HAIR, WHITE, .4) + R(24, 432, 260 * q, HAIR, WHITE) + up(24, 488, `${Math.floor(h + 1e-6) % 24}:${String(Math.floor(h % 1 * 6) * 10).padStart(2, '0')}`, LARGE, WHITE, t, .2) + ups(284, 420, note, WHITE, t, .4, 'end'));
  },
  beats: [.4, 3.4],
}, {shot: true, stands: 4.4});
