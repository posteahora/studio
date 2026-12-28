// The camera goes back through a hall where the user's pictures hang on both sides, and the shot is the last of them. For a
// portfolio, rooms of a house, a collection. Solid. Props: items (4 to 8 of {src, title}), title (at the end).
import {moment, list, object, plain, glide, out, span, mix, PI} from './_kit.js';
import {PLACES} from './_stand.js';
import {makeSolid} from './_solid.js';

export const meta = {duration: 5, live: true, opens: true};
export const defaults = {items: PLACES.map((src, i) => ({src, title: ['Kitchen', 'Living room', 'Cafe', 'House', 'Menu', 'Bag'][i]})), title: '6 works of this year'};

export const mount = moment(defaults, {leave: 3.1, flow: true}, (k, p, s) => {
  const {C} = k, {T} = s, items = list(p.items, 8, defaults.items).map(object).map(e => ({show: k.show(e), title: plain(e.title, 14)})), r = k.lean ? 0 : .3, me = s.shotSlab(10.8, 19.2, .3, {side: C.main}); s.scene.add(me);
  items.forEach((item, i) => { const left = i % 2 ? 1 : -1, z = 4 + Math.floor(i / 2) * 11 + (i % 2) * 5, m = s.slab(7.4, 10.4, .35, s.canvas(740, 1040, x => { k.box(x, 0, 0, 740, 1040, C.light); k.picture(x, item.show.picture, 24, 24, 692, item.title ? 850 : 992, 0, .5, .35); if (item.title) k.text(x, item.title, 40, 990, 120, C.dark, 'left', 660); }, true), {side: C.soft, r}); m.position.set(left * 7.8, .4, z); m.rotation.y = -left * .95; s.scene.add(m); });
  const floor = new T.Mesh(new T.PlaneGeometry(60, 160), s.material(C.floor)); floor.rotation.x = -PI / 2; floor.position.set(0, -9.7, 20); floor.receiveShadow = true; s.scene.add(floor); const far = 14 + Math.ceil(items.length / 2) * 11;
  return t => { const q = glide(span(t, .05, 2.2)) * (1 - glide(span(t, 3.05, .9))); s.camera.position.set(Math.sin(q * PI) * .8, q * .8, mix(26.4, 26.4 + far, q)); s.camera.rotation.set(-q * .02, 0, 0);
    return {back: c => k.ground(c, C.dark, null), front(c) { const a = out(span(t, 2, .35)) * (1 - out(span(t, 3.0, .2))); if (a > 0) k.plate(c, plain(p.title, 28), 540, 1290, 150, C.main, C.onMain, a, 'center'); }}; };
}, makeSolid);
