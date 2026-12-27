// Reels fly past the camera while the shot turns between them; then they stand in a column and the shot grows back out of it.
// For "I made all of these", a series, a portfolio of videos. Props: items (up to 12 of {src, name, views}).
import {moment, SAMPLES, list, object, plain, glide, span, mix, range, PI} from './_kit.js';
import {makeSolid} from './_solid.js';

export const meta = {duration: 4, live: true, opens: true};
export const defaults = {items: SAMPLES.map((src, i) => ({src, name: `reel ${i + 1}`, views: `${(i + 3) * 41} K`}))};

export const mount = moment(defaults, {beats: [2.05], leave: 3.15, flow: true}, (k, p, s) => {
  const {C} = k, entries = list(p.items, 12, [{}]).map(object).map(entry => ({show: k.show(entry), name: plain(entry.name, 18), views: plain(entry.views, 10)})), r = k.lean ? .1 : Math.min(.9, k.round / 60);
  const cover = i => { const e = entries[i % entries.length]; return s.canvas(420, 740, x => {
    k.picture(x, e.show.picture, 0, 0, 420, 740, 0, .5, .35); const g = x.createLinearGradient(0, 400, 0, 740); g.addColorStop(0, '#0000'); g.addColorStop(1, '#000c'); x.fillStyle = g; x.fillRect(0, 0, 420, 740);
    if (e.name) { k.box(x, 22, 622, 44, 44, C.main, 22); k.text(x, e.name[0].toUpperCase(), 44, 656, 34, C.onMain, 'center'); k.text(x, e.name, 78, 658, 38, C.light, 'left', 320); }
    if (e.views) { k.poly(x, [[26, 688], [26, 718], [52, 703]], C.light); k.text(x, e.views, 62, 717, 40, C.light); }
  }, true); };
  const covers = range(entries.length).map(cover), side = i => i % 2 ? C.main : C.light;
  const me = s.shotSlab(10.8, 19.2, .3, {side: C.main}); s.scene.add(me);
  const cards = range(16).map(i => { const m = s.slab(4.5, 7.93, .25, covers[(i + 1) % covers.length], {r, side: side(i)}); s.scene.add(m); m.a = i * 2.4; m.away = 6.2 + (i % 3) * 2.2; return m; });
  const column = range(6).map(i => { const m = s.slab(6.2, 10.92, .25, covers[(i + 5) % covers.length], {r, side: side(i)}); s.scene.add(m); return m; });
  return t => {
    const grown = glide(span(t, 3.15, .7)), away = glide(span(t, .05, .75)) * (1 - grown), lined = glide(span(t, 2.05, .75)), turn = span(t, .2, 2);
    me.scale.setScalar(mix(1, .575, away)); me.position.set(Math.sin(span(t, .4, 1.8) * PI) * 1.1 * (1 - lined), 0, -11 * away); me.rotation.set(0, Math.sin(turn * PI * 2) * .5 * away, Math.sin(turn * PI) * -.12);
    cards.forEach((m, i) => { const q = (t - .35 - i * .085) * 1.05, z = -95 + q * 92; m.visible = q > 0 && z < 16 && t < 2.75; m.position.set(Math.cos(m.a) * m.away, Math.sin(m.a) * m.away * 1.35, z); m.rotation.set(Math.sin(m.a) * .25, -Math.cos(m.a) * .45, Math.sin(m.a * 3) * .12); });
    column.forEach((m, i) => { const row = i < 3 ? i - 3 : i - 2; m.visible = lined > 0 && grown < 1; m.position.set(0, row * 11.7 + (1 - lined) * 46 + grown * row * 9, -11); });
    return {back: c => k.ground(c, C.dark, C.main, 1330, 1130)};
  };
}, makeSolid);
