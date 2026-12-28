// Three weeks of a calendar; one day is ringed. Props: first (the date the first of the 21 days has), pick (the date that is ringed), days
// (how many the month has), name (the weekday), note (the hour). times: when the day is said.
import {WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {first: 4, pick: 14, days: 31, name: 'Thursday', note: 'at 11:00'};

export const mount = piece(defaults, {
  draw({shade, T, D, wide, up, ups, range, ease, part, clamp}, {first, pick, days, name, note}, t) {
    const month = clamp(Math.round(days), 28, 31), at = i => (Math.round(first) - 1 + i) % month + 1, chosen = Math.max(0, range(21).findIndex(i => at(i) === Math.round(pick))), X = i => 34 + i % 7 * 23, Y = i => 436 + Math.floor(i / 7) * 29;
    return shade(300) + range(21).map(i => { const on = i === chosen && t > 1; return T(X(i), Y(i), String(at(i)), 14, WHITE, {w: on ? 600 : 400, a: 'middle', ls: 0, fit: 0, o: part(t, .1 + (i % 7 + Math.floor(i / 7)) * .04, .3) * (t > 1 && !on ? .62 : 1)}); }).join('')
      + D(`M${X(chosen)} ${Y(chosen) - 19}A14 14 0 1 1 ${X(chosen) - .1} ${Y(chosen) - 19}`, ease(t, .9, .55), WHITE, 1.8) + up(24, 406, name, 40, WHITE, t, 1.2, {fit: 170}) + ups(36 + Math.min(170, wide(name, 40)), 406, note, WHITE, t, 1.35);
  },
  beats: [.9],
}, {over: true});
