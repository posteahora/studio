// Three pictures come up behind the person on steps of a podium, the best one last and highest. For a rating, the best of the
// year, three favourites. Props: title, items (3 of {src, title}, from the third place to the first).
import {moment, list, object, plain, land, out, span} from './_kit.js';
import {PLACES, stand, opened, shown, heading} from './_stand.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'Best of the year', items: [['Bag', 5], ['Breakfast', 4], ['Terrace', 2]].map(([title, i]) => ({src: PLACES[i], title}))}, AT = [.5, 1.1, 1.8];

export const mount = moment(defaults, {beats: AT, leave: 3.35}, (k, p) => {
  const {C} = k, items = list(p.items, 3, defaults.items).map(object).map(e => ({show: k.show(e), title: plain(e.title, 12)})), s = stand(k, {top: 1000, room: null, fill: C.light}), X = [716, 40, 378], Y = [720, 620, 500], W = 324;
  return t => ({back(c) { s.wall(c, opened(t), () => { const a = shown(t, .25); c.globalAlpha = a; heading(k, c, p.title, 262, {z: 122, fill: C.dark, align: 'center'}); c.globalAlpha = 1 - out(span(t, 3.2, .22));
    items.forEach((e, i) => { const q = land(span(t, AT[i], .5)); if (q <= 0) return; const y = Y[i] + (1 - q) * 1300, first = i === items.length - 1, fill = first ? C.main : C.dark, r = k.lean ? 0 : Math.min(k.round, 30); k.box(c, X[i], y + 400, W, 1600, fill); k.picture(c, e.show.picture, X[i] + 14, y, W - 28, 380, r, .5, .3); k.text(c, String(items.length - i), X[i] + W / 2, y + 500 + k.sizeFor(200) * k.cap, 200, C.on(fill), 'center', W - 40); k.text(c, e.title, X[i] + W / 2, y + 462, 70, C.on(fill), 'center', W - 30); }); c.globalAlpha = 1; }); }});
});
