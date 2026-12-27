// A date: the days turn over like the leaves of a calendar and stop on the edge of a window. A full screen.
// Props: day (1 to 31), month, note (the hour, the place), images (one of the user's own). times: when the day is said, when the month is said.
import {LARGE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {day: 14, month: 'March', note: 'at 11:00, live', images: []};

export const mount = piece(defaults, {
  draw({paper, T, K, clip, cross, ph, up, ups, range, ease, part, clamp}, {day, month, note}, t) {
    const last = Math.round(clamp(day, 1, 31)), m = [.75, 1.2, 1.7].reduce((sum, a, i) => sum + ease(t, a, .4 + i * .1), 0), high = 330 * ease(t, .1, .8), days = range(4).map(i => (last - 4 + i + 31) % 31 + 1);
    return paper() + cross(180, 249 - high / 2, 156, high, ph(0, 150, 84, 216, 330, 1, .3), c => clip(0, 150, 360, 200, days.map((d, i) => Math.abs(i - m) >= 1 ? '' : T(180, 320 + (i - m) * 200, String(d), 220, c, {w: 200, ls: -.05, a: 'middle', fit: 320, o: i ? 1 : part(t, .2, .4)})).join('')))
      + up(180, 466, month, LARGE, K, t, 2.2, {a: 'middle'}) + ups(180, 498, note, K, t, 2.4, 'middle');
  },
  beats: [2.1, 2.2],
});
