// The room behind the person turns over in strips and is another place, then another, while they go on talking; then their own
// room is back. For areas, offices, trips, "from anywhere". Props: items (3 of {src, title}).
import {moment, list, object, plain, out, glide, span, range, PI} from './_kit.js';
import {photo} from '/library/_shared/samples.js';

export const meta = {duration: 4, live: true, opens: true, person: true};
export const defaults = {items: [{src: photo('old-town'), title: 'Old town'}, {src: photo('beach'), title: 'Beach'}, {src: photo('city'), title: 'Centre'}]};

const TURNS = [.35, 1.35, 2.3], STRIPS = 7;
export const mount = moment(defaults, {beats: TURNS, leave: 3.3}, (k, p) => {
  const {C} = k, items = list(p.items, 3, [{}]).map(object).map(e => ({show: k.show(e), title: plain(e.title, 24)})), turns = [...TURNS.slice(0, items.length), 3.3], w = 1080 / STRIPS;
  return t => ({back(c) {
    k.lv(0, 0, 1080, 1920);
    for (const i of range(STRIPS)) {
      let place = 0, face = 1; turns.forEach((at, j) => { const q = span(t, at + i * .035, .42); if (q <= 0) return; const e = glide(q); place = e >= .5 ? j + 1 : j; face = q < 1 ? Math.max(.02, Math.abs(Math.cos(e * PI))) : 1; });
      const x = i * w, own = place === 0 || place > items.length; if (own && face === 1) continue;
      c.save(); c.beginPath(); c.rect(x, 0, w + 1, 1920); c.clip(); k.box(c, x, 0, w + 1, 1920, C.dark); c.translate(x + w / 2, 0); c.scale(face, 1); c.translate(-x - w / 2, 0); c.beginPath(); c.rect(x, 0, w + 1, 1920); c.clip(); if (own) k.lv(0, 0, 1080, 1920); else k.picture(c, items[place - 1].show.picture, 0, 0, 1080, 1920, 0, .5, .45); c.restore();
    }
    if (t > .35) k.person(); const now = Math.max(0, turns.slice(0, items.length).filter(at => t >= at + .2).length - 1); if (t > .6 && t < 3.35) k.plate(c, items[now].title, 80, 1330, 170, C.main, C.onMain, out(span(t, turns[now] + .35, .3)));
  }});
});
