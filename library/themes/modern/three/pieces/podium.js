import {PICTURES, entries, fall, glide, land, mix, out, plain, scene, span, PI} from '/library/_shared/scene3d.js';

// Third, second and first place rise, and each thing drops on its step; the winner turns. For a top three of dishes, products or services.
// Props: items (3 of {src, text}, first place first), text (the plate above). times: third place, second, first.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {items: [{src: PICTURES[5], text: 'Lunch bowl'}, {src: PICTURES[2], text: 'Coffee'}, {src: PICTURES[4], text: 'Tote bag'}], text: 'most ordered'};

export const mount = scene(defaults, {beats: [0.3, 1, 1.75], lift: 130}, (k, p, s) => {
  const {C} = k, items = entries(p.items, 3), places = [[0, 6.6, C.main, C.step, 1.75], [-3.42, 4.9, C.other === C.main ? C.light : C.soft, C.other === C.main ? C.soft : C.mute, 1], [3.42, 3.2, C.other === C.main ? C.soft : C.mute, C.grey, 0.3]].map(([x, h, colour, side, at], i) => {
    const text = plain(items[i]?.text, 14), front = s.canvas(340, Math.round(h * 100), c => { k.box(c, 0, 0, 340, h * 100, colour); k.text(c, String(i + 1), 170, 236, 230, C.on(colour), 'center'); k.text(c, text, 170, 300, 62, C.on(colour), 'center', 300); });
    const step = s.block(3.4, h, 3.4, [side, side, C.light, side, front, side]), thing = s.slab(3.2, 3.2, 0.3, s.photo(items[i], 480, 480), {side: C.dark, r: k.lean ? 0 : 0.3}), place = s.group(step, thing); place.position.x = x; s.scene.add(place); return {step, thing, h, at, x};
  }); s.floor(-6.5);
  return t => {
    places.forEach(({step, thing, h, at, x}, i) => { const q = land(span(t, at, 0.55)), down = span(t, at + 0.35, 0.35); step.visible = q > 0; step.scale.y = Math.max(0.01, q); step.position.y = -6.5 + (h * q) / 2; thing.visible = down > 0; thing.position.y = -6.5 + h * q + 1.75 + (1 - fall(down)) * 12; thing.rotation.y = -x * 0.05 + (i ? 0 : glide(span(t, 2.55, 0.9)) * 2 * PI); if (!i) thing.scale.setScalar(1 + 0.12 * land(span(t, 2.3, 0.4))); });
    s.camera.position.set(mix(-5, 0, glide(span(t, 0, 3))), 3.4, 28.4); s.camera.lookAt(0, -0.3, 0);
    return {back: c => k.ground(c, C.dark, C.grey, 1430, 1300), front: c => k.plate(c, plain(p.text, 20), 540, 290, 150, C.light, C.dark, out(span(t, 0.15, 0.35)), 'center')};
  };
});
