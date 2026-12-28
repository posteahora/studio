// The things one works with stand round the head on plates of their own, one after another. For tools, ingredients, services in one
// price. Props: title, items (3 to 6 of {src, title}).
import {moment, list, object, plain, land, out, span} from './_kit.js';
import {PLACES, stand, opened, shown, heading} from './_stand.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'We build all of it', items: ['Kitchen', 'Living room', 'Cafe', 'House'].map((title, i) => ({src: PLACES[i], title}))};
const SPOTS = {3: [[80, 560], [80, 960], [760, 760]], 4: [[70, 520], [770, 520], [70, 900], [770, 900]], 5: [[60, 480], [780, 480], [40, 790], [800, 790], [60, 1100]], 6: [[60, 470], [780, 470], [30, 770], [810, 770], [60, 1070], [780, 1070]]};

export const mount = moment(defaults, {beats: [.5, .85, 1.2, 1.55, 1.9, 2.2], leave: 3.35}, (k, p) => {
  const {C} = k, items = list(p.items, 6, defaults.items).map(object).map(e => ({show: k.show(e), title: plain(e.title, 12)})), spots = SPOTS[Math.max(3, items.length)], s = stand(k, {top: 620, room: null, fill: C.light});
  return t => ({back(c) { s.wall(c, opened(t), () => { c.globalAlpha = shown(t, .25); heading(k, c, p.title, 262, {z: 122, fill: C.dark, align: 'center'}); c.globalAlpha = 1; }); },
    front(c) { items.forEach((item, i) => { const q = land(span(t, .5 + i * .35, .45)) * (1 - out(span(t, 3.15 + i * .02, .2))); if (q <= 0) return; const [x, y] = spots[i], w = 240, h = 270, r = k.lean ? 0 : Math.min(k.round, 44);
      c.save(); c.translate(x + w / 2, y + h / 2 + Math.sin(t * 1.6 + i) * 6); c.scale(q, q); c.shadowColor = 'rgba(0,0,0,.28)'; c.shadowBlur = 40; c.shadowOffsetY = 14; k.box(c, -w / 2, -h / 2, w, h, C.dark, r); c.shadowColor = 'transparent';
      k.picture(c, item.show.picture, -w / 2 + 12, -h / 2 + 12, w - 24, item.title ? h - 90 : h - 24, Math.max(0, r - 10), .5, .4); if (item.title) k.text(c, item.title, 0, h / 2 - 26, 62, C.light, 'center', w - 30); c.restore(); }); }});
});
