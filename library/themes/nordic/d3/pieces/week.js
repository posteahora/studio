// Seven days as thin bars at the foot of the shot, the best one bright; the head stays clear. Props: title (what is counted), days (seven letters),
// values (seven figures). times: when the days are said, when the best one is.
import {rowsOf} from '../../charts.js';
import {HAIR, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {title: 'bookings a day', days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], values: ['8', '11', '9', '14', '22', '31', '18']};

export const mount = piece(defaults, {
  draw({shade, R, T, ups, ease, part}, {title, days, values}, t) {
    const rows = rowsOf(days, values), foot = 470, X = i => 46 + i * 44.7, top = rows.findIndex(r => r.share === 1);
    return shade(340, .62) + R(24, foot, 312 * ease(t, .1, .7), HAIR, WHITE) + rows.map((r, i) => { const on = i === top, h = 72 * r.share * ease(t, .4 + i * .12, .7); return R(X(i) - (on ? 5 : 1.5), foot - h, on ? 10 : 3, h, WHITE, on ? 1 : .8) + T(X(i), foot + 20, r.name, 16, WHITE, {a: 'middle', w: on ? 600 : 400, ls: 0, fit: 40, o: part(t, .3 + i * .1, .3)}); }).join('')
      + (top >= 0 ? T(X(top), foot - 80, rows[top].said, 24, WHITE, {a: 'middle', o: part(t, 1.6, .3), fit: 70}) : '') + ups(top < 3 ? 336 : 24, 408, title, WHITE, t, .3, top < 3 ? 'end' : 'start', {fit: 170});
  },
  beats: [.4, 1.6],
}, {over: true});
