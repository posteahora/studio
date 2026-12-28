import {PICTURES, fall, glide, land, mix, out, plain, range, scene, span, PI} from '/library/_shared/scene3d.js';

// Your place as a shopfront: the letters of your name drop on the sign, your photo is in the window, the door opens. For a cafe, a salon, a
// shop. Props: name (up to 10 letters), image (in the window), door (a picture on the door), open ("OPEN"), text (the plate: the address). times: the plate, the door.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {name: 'NORTH', image: PICTURES[2], door: PICTURES[5], open: 'OPEN', text: '214 Colon Avenue'};

export const mount = scene(defaults, {beats: [1.7, 2.2], lift: 130}, (k, p, s) => {
  const {C} = k, {T} = s, shop = s.group(), name = plain(p.name, 10).toUpperCase() || ' ', word = plain(p.open, 10), sign = s.letters(name, 1.9, 0.7, C.light, C.other === C.main ? C.main : C.mute), stripe = C.other === C.main ? C.main : C.mute; s.scene.add(shop);
  sign.scale.setScalar(Math.min(1, 9.4 / sign.wide)); shop.add(s.put(s.block(14, 12, 0.6, C.dark), 0, 1, -1), s.put(sign, 0, 5.2, -0.3), s.put(s.slab(7.4, 6, 0.2, s.photo(p.image, 740, 600), {side: C.light}), -2.3, -0.6, -0.55));
  for (const [w, h, x, y] of [[7.8, 0.35, -2.3, 2.55], [7.8, 0.35, -2.3, -3.75], [0.35, 6.6, -6.1, -0.6], [0.35, 6.6, 1.5, -0.6]]) shop.add(s.put(s.block(w, h, 0.6, C.light), x, y, -0.4));
  const hinge = s.group(), leaf = s.slab(3.6, 7.6, 0.25, s.photo(p.door, 360, 760, {ground: C.main, inset: [50, 50, 260, 440]}), {side: C.step}), plate = s.slab(1.9, 0.8, 0.1, s.canvas(380, 160, x => { k.box(x, 0, 0, 380, 160, C.light); k.text(x, word, 190, 122, 124, C.dark, 'center', 340); }), {side: C.soft}); hinge.position.set(2.6, -1.2, -0.5); leaf.position.x = 1.8; plate.position.set(1.8, -2.4, 0.25); plate.visible = Boolean(word); hinge.add(leaf, plate); shop.add(hinge);
  for (const i of range(9)) { const top = s.put(s.block(1.02, 0.14, 2.6, i % 2 ? C.light : stripe), -6.4 + i * 1.02, 3.35, 0.75); top.rotation.x = 0.5; shop.add(top, s.put(s.block(1.02, 0.5, 0.1, i % 2 ? C.light : stripe), -6.4 + i * 1.02, 2.5, 1.93)); }
  shop.add(s.put(s.block(40, 0.3, 14, C.soft), 0, -5.15, 4)); for (const x of [-4.6, 6]) { const bush = new T.Mesh(new T.IcosahedronGeometry(1, 1), s.material('#6F8F5C')); bush.material.flatShading = true; bush.castShadow = true; shop.add(s.put(s.block(1.1, 1.1, 1.1, C.other === C.main ? C.step : C.mute), x, -4.4, 1.6), s.put(bush, x, -3.1, 1.6)); }
  return t => {
    sign.children.forEach((letter, i) => { const at = 0.35 + i * Math.min(0.1, 0.8 / sign.children.length), down = span(t, at, 0.35); letter.visible = down > 0; letter.position.y = (1 - fall(down)) * 9 + Math.sin(span(t, at + 0.35, 0.2) * PI) * 0.25; }); hinge.rotation.y = -land(span(t, 2.2, 0.8));
    const near = glide(span(t, 0, 3.7)); s.camera.position.set(mix(-13, -1, near), mix(3.5, 0.5, near), mix(30, 27, near)); s.camera.lookAt(0, 0.4, 0);
    return {back: c => k.ground(c, C.light, C.pale, 1330, 1330), front: c => k.plate(c, plain(p.text, 28), 540, 1316, 124, C.main, C.onMain, out(span(t, 1.7, 0.35)), 'center')};
  };
});
