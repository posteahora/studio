import {PICTURES, fall, glide, land, list, mix, out, plain, scene, span, PI} from '/library/_shared/scene3d.js';

// Your product as a box: it drops, turns right round, and the price springs up beside it. For a shop, a brand, packaging. Props: front
// (a picture of the whole front of your box, 2:3), or image (a photo of the product) with name and note; details (2 lines on its side); price; text (the plate). times: the turn, the price, the plate.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {image: PICTURES[4], name: 'NORTH', note: 'made by hand', details: ['leather', 'one size'], price: '$48', text: 'with you tomorrow'};

export const mount = scene(defaults, {beats: [1, 2.55, 2.9], lift: 120}, (k, p, s) => {
  const {C} = k, name = plain(p.name, 12), note = plain(p.note, 24), whole = k.show(p.front), photo = k.show(p.image), details = list(p.details, 2).map(line => plain(line, 16)), price = plain(p.price, 9);
  const foot = x => { k.poly(x, [[0, k.edge(560, 430)], [560, k.edge(430, 560)], [560, 840], [0, 840]], C.dark); k.text(x, name, 280, 690, 190, C.light, 'center', 500); k.text(x, note, 280, 770, 68, C.main, 'center', 500); };
  const front = s.canvas(560, 840, x => { k.box(x, 0, 0, 560, 840, C.main); if (whole.held) return whole.fill(x, 0, 0, 560, 840); photo.fill(x, 50, 50, 460, 340); foot(x); }, whole.moving || photo.moving), side = s.canvas(560, 840, x => { k.box(x, 0, 0, 560, 840, C.main); details.forEach((line, i) => k.text(x, line, 280, 205 + i * 105, 116, C.onMain, 'center', 480)); foot(x); });
  const box = s.group(s.block(6, 9, 4, [side, side, C.main, C.step, front, front])), tag = s.slab(3.4, 2, 0.2, s.canvas(510, 300, x => { k.box(x, 0, 0, 510, 300, C.light); k.text(x, price, 255, 237, 255, C.dark, 'center', 440); }), {side: C.other === C.main ? C.dark : C.grey, r: k.lean ? 0 : 0.3}); s.scene.add(box, tag); s.floor(-4.6, 0.5);
  return t => {
    const down = span(t, 0.1, 0.45); box.position.set(-0.5, -0.1 + (1 - fall(down)) * 20 + Math.sin(span(t, 0.55, 0.3) * PI) * 0.7, -2); box.scale.y = 1 - Math.sin(span(t, 0.53, 0.2) * PI) * 0.06; box.rotation.y = mix(-0.55, 2 * PI - 0.55, glide(span(t, 1, 1.5)));
    tag.position.set(2.7, 4.2, 2.4); s.size(tag, price ? land(span(t, 2.55, 0.4)) : 0); tag.rotation.set(0, -0.25, 0.12);
    return {back: c => k.ground(c, C.dark, C.grey, 1290, 1150), front: c => k.plate(c, plain(p.text, 28), 540, 1336, 124, C.light, C.dark, out(span(t, 2.9, 0.35)), 'center')};
  };
});
