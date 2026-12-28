// The shot turns aside and three works stand in its place one after another, each with its name and a figure. For flats, repairs,
// dishes, cases. Props: items (3 of {src, title, note}).
import {moment, list, object, plain, land, out, glide, span, mix, clamp} from './_kit.js';
import {photo} from '/library/_shared/samples.js';
import {makeSolid} from './_solid.js';

export const meta = {duration: 4, live: true, opens: true};
export const defaults = {items: [{src: photo('old-town'), title: 'Old town', note: '$180,000'}, {src: photo('flat'), title: 'Centre', note: '$240,000'}, {src: photo('living-room'), title: 'Harbour', note: '$310,000'}]};

const TURNS = [.75, 1.55, 2.3];
export const mount = moment(defaults, {beats: TURNS, leave: 3}, (k, p, s) => {
  const {C, plate} = k, {T} = s, items = list(p.items, 3, [{}]).map(object).map(e => ({show: k.show(e), title: plain(e.title, 24), note: plain(e.note, 20)})), n = items.length, r = k.lean ? 0 : .5;
  const me = s.shotSlab(10.8, 19.2, .3, {side: C.main}); s.scene.add(me);
  const cards = items.map(item => { const m = s.slab(7.6, 12.2, .3, s.canvas(760, 1220, x => k.picture(x, item.show.picture, 0, 0, 760, 1220, 0, .5, .4), true), {side: C.light, r}); s.scene.add(m); return m; });
  const floor = new T.Mesh(new T.PlaneGeometry(120, 120), new T.ShadowMaterial({opacity: .45})); floor.rotation.x = -Math.PI / 2; floor.position.y = -8.3; floor.receiveShadow = true; s.scene.add(floor);
  const put = (m, d) => { m.position.set(d * 8.2 - Math.sign(d) * Math.min(1, Math.abs(d)) * 1.2, .6, -9 - Math.min(1.5, Math.abs(d)) * 4); m.rotation.y = -clamp(d, -1, 1) * .75; };
  return t => {
    const open = glide(span(t, .05, .55)) * (1 - glide(span(t, 3.35, .55))), turned = TURNS.slice(0, n).reduce((sum, at) => sum + land(span(t, at, .5)), 0) + (t > 3 ? land(span(t, 3, .45)) : 0), now = clamp(TURNS.slice(0, n).filter(at => t >= at + .22).length - 1, 0, n - 1);
    put(me, t > 2.9 ? n + 1 - turned : -turned); me.scale.setScalar(mix(1, .64, open)); me.position.set(me.position.x * open, .6 * open, me.position.z * open); me.rotation.y *= open;
    cards.forEach((m, i) => { put(m, i + 1 - turned); m.visible = open > .02 && Math.abs(i + 1 - turned) < 2.4; m.position.z -= (1 - open) * 3; });
    return {back: c => k.ground(c, C.dark, C.main, 1430, 1230), front(c) { if (t < .95 || t > 3.05) return; const at = TURNS[now]; plate(c, items[now].title, 540, 1370, 150, C.dark, C.light, out(span(t, at + .23, .25)), 'center'); plate(c, items[now].note, 540, 290, 140, C.light, C.dark, out(span(t, at + .3, .25)), 'center'); }};
  };
}, makeSolid);
