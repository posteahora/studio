import {clamp, dark, land, main, num, object, shade, span, text} from '../../objects.js';
import {LEFT, page, person, up, WIDE} from '../../charts.js';

// Ten people, and as many of them as the storyboard says turn dark one after another while the figure counts. For "seven out
// of ten". Props: count, of (5 or 10), label (beside the figure), note (what they do). times: the count starts, the note.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {count: 7, of: 10, label: 'out of 10', note: 'buy on a recommendation'};

export const mount = object('screen', [.95, 2], (t, props) => {
  const of = num(props.of, 5, 10, 10) > 5 ? 10 : 5, count = Math.round(num(props.count, 0, of, 7)), step = .91 / Math.max(1, count);
  const people = Array.from({length: of}, (_, i) => { const from = .95 + i * step, on = i < count && t > from; return person(160 + (i % 5) * 155, 1010 + Math.floor(i / 5) * 260, 1.12 * land(span(t, .35 + i * .04, .35)) * (on ? 1 + .18 * Math.sin(clamp((t - from) / .2) * Math.PI) : 1), on ? dark : shade); });
  const n = Math.floor(clamp((t - .95) / step + 1, 0, count)), beside = n > 9 ? 400 : 225;
  return page(t, main, text(n, 80, 690, 430, dark) + up(t, .5, props.label, 80 + beside, 680, 150, RIGHT_ - beside, dark) + people.join('') + up(t, 2, props.note, LEFT, of > 5 ? 1450 : 1200, 82, WIDE, dark));
});
const RIGHT_ = 790;
