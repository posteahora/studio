// The shot lies down as the first clip of a timeline and the camera flies along it, over the clips, the words and the sound, to
// the last one, which stands up as the shot again. For editing, a process, a day in many clips. Props: items (up to 8 of {src, text}).
import {moment, SAMPLES, list, object, plain, glide, span, mix, range, PI} from './_kit.js';
import {makeSolid} from './_solid.js';

export const meta = {duration: 4, live: true, opens: true};
export const defaults = {items: ['you do not', 'need to edit', 'to sell', 'every day', 'one take', 'no cuts', 'in minutes', 'done'].map((text, i) => ({src: SAMPLES[i], text}))};

export const mount = moment(defaults, {leave: 2.75, flow: true}, (k, p, s) => {
  const {C} = k, {T} = s, items = list(p.items, 8, [{}]).map(object).map(e => ({show: k.show(e), text: plain(e.text, 18)})), r = k.lean ? .15 : .5, table = new T.Group(); s.scene.add(table);
  const lying = (w, l, face, x, z, h = .5) => { const m = s.slab(w, l, h, face, {side: C.dark, r}); m.rotation.x = -PI / 2; m.position.set(x, -7.2 + h / 2, z); table.add(m); };
  const clips = items.map(item => s.canvas(700, 820, x => k.picture(x, item.show.picture, 0, 0, 700, 820, 0, .5, .25), true));
  for (const i of range(8)) {
    const z = -17 - i * 8.6, item = items[i % items.length], word = i % 2 ? C.light : C.main;
    lying(7, 8.2, clips[i % clips.length], -.6, z);
    lying(2.4, 7.6, s.canvas(240, 760, x => { k.box(x, 0, 0, 240, 760, word); x.translate(120, 380); x.rotate(-PI / 2); k.text(x, item.text, 0, 48, 130, C.on(word), 'center', 700); x.setTransform(1, 0, 0, 1, 0, 0); }), 5.1, z);
    lying(1.9, 8.2, s.canvas(190, 820, x => { k.box(x, 0, 0, 190, 820, C.grey); for (const j of range(40)) { const h = 30 + Math.abs(Math.sin(j * 1.3 + i) * Math.cos(j * .41)) * 130; k.box(x, 95 - h / 2, j * 20.5 + 4, h, 11, C.soft); } }), -5.7, z, .4);
  }
  const floor = new T.Mesh(new T.PlaneGeometry(60, 220), s.material(C.floor)); floor.rotation.x = -PI / 2; floor.position.set(0, -7.25, -60); floor.receiveShadow = true;
  const head = new T.Mesh(new T.BoxGeometry(17, .22, .5), s.material(C.main)), hinge = () => { const m = s.shotSlab(10.8, 19.2, .2, {side: C.main, back: C.dark}), g = new T.Group(); m.position.y = 9.6; g.add(m); s.scene.add(g); return g; };
  table.add(floor); s.scene.add(head); const first = hinge(), last = hinge();
  return t => {
    const lies = glide(span(t, .05, .65)), flown = glide(span(t, .45, 2.6)), up = glide(span(t, 2.75, .75)), look = glide(span(t, .2, .8)), z = mix(26.4, -52, flown);
    table.position.y = -14 * (1 - glide(span(t, .02, .4)) * (1 - glide(span(t, 2.9, .5))));      // out of the way while the shot is the whole frame
    first.position.set(0, mix(-9.6, -7, lies), -lies); first.rotation.x = -lies * PI / 2; first.scale.setScalar(mix(1, .55, lies)); first.visible = t < 2;
    s.camera.position.set(Math.sin(flown * PI) * 2.2 * (1 - up), mix(look * 5.2, 0, up), z); s.camera.rotation.set(mix(-.3 * look, 0, up), Math.sin(flown * PI * 2) * .06 * (1 - up), Math.sin(flown * PI) * .05 * (1 - up));
    head.position.set(0, -6.3, z - 21 - 4 * (1 - flown)); head.visible = t > .5 && t < 2.9;
    last.position.set(0, mix(-7, -9.6, up), -78.4); last.rotation.x = -(1 - up) * PI / 2; last.visible = t > 1.2; last.scale.setScalar(mix(.6, 1, up));
    return {back: c => k.ground(c, C.dark)};
  };
}, makeSolid);
