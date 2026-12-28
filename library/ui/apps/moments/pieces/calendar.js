// A month fills up: the days are taken one after another, and the last free one is ringed. For bookings, a plan, "three places left".
// Props: title (the month), days (how many it has), first (its first weekday, 1 is Monday), taken (the days that are full), value (the day that is ringed), note.
import {app, out, span, glide, land, plain, list, number, range, clamp, PI} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'March', days: 31, first: 7, taken: [2, 3, 5, 6, 9, 10, 11, 13, 16, 17, 18, 19, 23, 24, 26], value: 20, note: 'one day left'};

export const mount = app(defaults, {beats: [.5, 2.1]}, {name: p => p.title, icon: 'calendar', tone: 'day', accent: '#E8622C', h: 640, note: p => p.note}, (a, p) => {
  const n = clamp(Math.round(number(p.days)), 28, 31), first = clamp(Math.round(number(p.first)), 1, 7) - 1, taken = list(p.taken, 31).map(number), pick = Math.round(number(p.value)), rows = Math.ceil((n + first) / 7), step = 500 / rows;
  return (t, c) => range(n).forEach(i => { const day = i + 1, at = i + first, x = 104 + at % 7 * 125.5, y = 122 + step / 2 + Math.floor(at / 7) * step, order = taken.indexOf(day), full = order >= 0 ? glide(span(t, .5 + order / Math.max(1, taken.length) * 1.3, .25)) : 0, mine = day === pick, r = Math.min(44, step * .46);
    a.come(out(span(t, .2 + at * .008, .3)), () => { if (full) a.box(x - 54 * full, y - r, 108 * full, 2 * r, 22, a.panel); if (mine) { const q = land(span(t, 2.1, .4)); if (q > 0) a.dot(x, y, r * 1.04 * q, a.accent); } a.text(String(day), x, y, 44, {w: mine && t > 2.2 ? 700 : 500, fill: mine && t > 2.2 ? '#FFFFFF' : full > .5 ? '#B4B6BA' : a.ink, al: 'center'}); if (full) a.line([[x - 26, y + 1], [x - 26 + 52 * full, y + 1]], '#B4B6BA', 4); }, 10); });
});
