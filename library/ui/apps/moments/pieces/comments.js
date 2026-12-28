// The comments of a post come up one by one, and the last one is the word you ask for. For "write a word below", the talk under a
// video. Props: items (2 or 3 of {name, text}; the last one is lit up), value (how many comments), times (the second of each).
import {app, out, span, land, plain, list, object, number, figure} from '../../app.js';
import {photo} from '/library/_shared/samples.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {value: 1284, items: [{name: 'north.cafe', text: 'Saving this for Monday'}, {name: 'marta.studio', text: 'Where was this a year ago?'}, {name: 'you', text: 'GUIDE'}]}, AT = [.45, 1.05, 1.8];

export const mount = app(defaults, {beats: AT}, {name: 'Comments', icon: 'chat', tone: 'day', accent: '#E1306C', h: 600, note: p => figure(number(p.value), p.thousands ?? ',')}, (a, p) => {
  const items = list(p.items, 3, defaults.items).map(object), shows = items.map((e, i) => a.show(e.src ?? photo(['cafe', 'flowers', 'plant'][i])));
  return (t, c) => items.forEach((e, i) => { const last = i === items.length - 1, y = 206 + i * 154, q = last ? land(span(t, AT[i], .4)) : out(span(t, AT[i], .35)); a.come(q, () => {
    if (last) a.box(24, y - 72, 912, 144, 40, a.see(a.accent, .1)); a.pic(shows[i], 44, y - 46, 92, 92, 46); a.text(plain(e.name, 22), 162, y - 30, 36, {w: 600, fill: a.soft, max: 620}); a.text(plain(e.text, 32), 162, y + 24, last ? 58 : 48, {w: last ? 700 : 500, fill: last ? a.accent : a.ink, max: 640});
    const liked = last && t > AT[i] + .7, z = liked ? 46 * land(span(t, AT[i] + .7, .3)) : 46; a.icon('heart', 880, y, z, liked ? a.accent : a.soft, {solid: liked}); }); });
});
