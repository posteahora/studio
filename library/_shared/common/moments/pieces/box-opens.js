// A parcel stands in the dark, its lid goes up, and the shot flies out of it to the full frame. For a present, a new product, a
// reveal after a pause. Solid. Props: title (on the box), note (while it is shut).
import {moment, plain, out, glide, land, span, mix, PI} from './_kit.js';
import {makeSolid} from './_solid.js';

export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'NEW', note: 'something is coming'};

export const mount = moment(defaults, {beats: [.1, 1.9], leave: 2.7}, (k, p, s) => {
  const {C} = k, {T} = s, box = new T.Group(), D = 7.6, H = 6, side = (word, fill) => s.canvas(760, 600, x => { k.box(x, 0, 0, 760, 600, fill); k.box(x, 330, 0, 100, 600, C.dark); if (word) { const w = k.width(x, word, 210); k.box(x, 380 - Math.min(660, w + 60) / 2, 180, Math.min(660, w + 60), 240, C.light); k.text(x, word, 380, 300 + k.sizeFor(210) * k.cap / 2, 210, C.dark, 'center', 600); } });
  const face = (w, h, map) => new T.Mesh(new T.PlaneGeometry(w, h), s.material(map)), wall = (map, turn) => { const g = new T.Group(), m = face(D, H, map), inner = face(D, H, C.shade); m.position.z = D / 2; inner.position.z = D / 2 - .05; inner.rotation.y = PI; g.add(m, inner); g.rotation.y = turn; return g; };
  const front = side(plain(p.title, 10), C.main), plainSide = side('', C.main); box.add(wall(front, 0), wall(plainSide, PI / 2), wall(plainSide, PI), wall(plainSide, -PI / 2)); const base = face(D, D, C.shade); base.rotation.x = -PI / 2; base.position.y = -H / 2 + .02; box.add(base);
  const lid = new T.Group(), top = new T.Mesh(new T.BoxGeometry(D + .5, 1.3, D + .5), s.material(C.main)), band = new T.Mesh(new T.BoxGeometry(1.06, 1.34, D + .54), s.material(C.dark)); lid.add(top, band); s.scene.add(box, lid); for (const m of [top, band]) m.castShadow = true;
  const floor = new T.Mesh(new T.PlaneGeometry(200, 200), new T.ShadowMaterial({opacity: .4})); floor.rotation.x = -PI / 2; floor.position.y = -7.4; floor.receiveShadow = true; s.scene.add(floor); const me = s.shotSlab(10.8, 19.2, .2, {side: C.light}); s.scene.add(me);
  return t => {
    const fall = glide(span(t, .02, .4)), dip = glide(span(t, .34, .28)), shut = out(span(t, .5, .3)), open = glide(span(t, 1.7, .6)), up = glide(span(t, 1.95, .75)), full = glide(span(t, 2.7, .7)), shake = Math.sin(t * 38) * .05 * span(t, 1.15, .5) * (1 - span(t, 1.68, .1)), y = -7.4 + H / 2;
    box.position.set(shake, y - full * 26, -14); box.rotation.y = -.5 + .25 * t * .4; lid.position.set(box.position.x + open * 7 , y + H / 2 + .5 + (1 - shut) * 16 + open * 7 - full * 30, -14 - open * 4); lid.rotation.set(-open * .5, box.rotation.y, -open * 1.1);
    // in: the shot drops into the box; out: it rises and comes up to the frame
    const inside = t < 1.9, size = inside ? mix(1, .3, fall) : mix(.3, 1, Math.max(up * .45, full)); me.visible = t < .64 || t > 1.9; me.scale.setScalar(size); me.position.set(0, inside ? mix(mix(0, 3.6, fall), y, dip) : mix(mix(y, 5.4, up), 0, full), inside ? -14 * fall : mix(-14, 0, Math.max(up * .3, full))); me.rotation.y = inside ? fall * .3 : (1 - up) * .5 - Math.sin(up * PI) * .15;
    return {back: c => { k.ground(c, C.dark, C.floor, 1490, 1430); }, front(c) { const a = out(span(t, .7, .3)) * (1 - out(span(t, 1.65, .2))); if (a > 0) { c.globalAlpha = a; k.text(c, plain(p.note, 30), 540, 420, 120, C.light, 'center', 940); c.globalAlpha = 1; } }};
  };
}, makeSolid);
