// The shot is swiped away like a reel in the feed: other people's reels go by, each with its views, and the shot comes back
// as the one that took off. For hooks, reach, "why nobody watches". Props: items (3 of {src, name, views, likes}), name
// (yours), value (your views), likes (yours), unit ("views").
import {moment, SAMPLES, list, object, plain, land, out, span, range} from './_kit.js';

export const meta = {duration: 4, live: true, opens: true};
export const defaults = {items: [{src: SAMPLES[1], name: 'north.cafe', views: '840', likes: '12'}, {src: SAMPLES[4], name: 'south.cars', views: '1,970', likes: '48'}, {src: SAMPLES[6], name: 'clara.fit', views: '612', likes: '9'}], name: 'your.brand', value: '1.2 M', likes: '96 K', unit: 'views'};

const SWIPES = [.55, 1.3, 2, 2.7];
export const mount = moment(defaults, {beats: SWIPES, leave: 3.75}, (k, p) => {
  const {C} = k, given = list(p.items, 3, [{}]).map(object), unit = plain(p.unit, 14), shown = value => [plain(value, 10), unit].filter(Boolean).join(' ');
  const stops = [{own: true}, ...range(3).map(i => given[i % given.length]).map(e => ({show: k.show(e), name: plain(e.name, 22), views: e.views ? shown(e.views) : '', likes: plain(e.likes, 7)})), {own: true, name: plain(p.name, 22), views: p.value ? shown(p.value) : '', likes: plain(p.likes, 7), mine: true}];
  return t => ({back(c) {
    const at = SWIPES.reduce((sum, x) => sum + land(span(t, x, .42)), 0), ui = span(t, .1, .3) * (1 - span(t, 3.75, .2)), liked = t > 3.15;
    k.box(c, 0, 0, 1080, 1920, C.dark);
    stops.forEach((stop, i) => {
      const y = (i - at) * 1950; if (Math.abs(y) > 1950) return;
      c.save(); c.translate(0, y); if (stop.own) k.lv(0, 0, 1080, 1920); else k.picture(c, stop.show.picture, 0, 0, 1080, 1920, 0, .5, .3, 1.02 + .02 * t);
      c.globalAlpha = ui; const g = c.createLinearGradient(0, 1200, 0, 1920); g.addColorStop(0, '#0000'); g.addColorStop(1, '#000b'); c.fillStyle = g; c.fillRect(0, 1200, 1080, 720);
      k.heart(c, 965, 1000, 50, stop.mine && liked ? C.main : C.light); if (stop.likes) k.text(c, stop.likes, 965, 1130, 66, C.light, 'center', 190);
      k.box(c, 915, 1200, 100, 78, C.light, 24); k.poly(c, [[930, 1270], [980, 1270], [934, 1310]], C.light); k.poly(c, [[915, 1410], [1020, 1370], [980, 1480], [964, 1432]], C.light);
      if (stop.name) k.text(c, stop.name, 80, 1500, 78, C.light, 'left', 760);
      c.globalAlpha = 1; k.plate(c, stop.views, 70, 1250, 150, C.main, C.onMain, out(span(t, [0, .8, 1.55, 2.25, 2.95][i], .25)) * (stop.mine ? 1 - span(t, 3.7, .2) : 1)); c.restore();
    });
    if (liked) for (const i of range(9)) { const q = span(t, 3.1 + i * .05, .8); if (q > 0 && q < 1) { c.globalAlpha = 1 - q; k.heart(c, 1000 - i * 83 % 190, 1000 - q * 700 - i % 3 * 60, 30 + i % 3 * 8, i % 2 ? C.main : C.light); c.globalAlpha = 1; } }
  }});
});
