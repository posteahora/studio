import {PICTURES, clamp, glide, mix, out, plain, scene, span, PI} from '/library/_shared/scene3d.js';

// A laptop opens on your site, comes closer and the page scrolls. For a site, an online course, a program. Props: image (a long
// screenshot of the page), text (the plate). times: when the plate lands.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {image: '', text: 'your site in 7 days'};

function sample(k, x, y, photos) {
  const {C} = k; k.box(x, 0, 0, 960, 600, C.light); x.save(); x.translate(0, -y); photos[0].fill(x, 0, 56, 960, 400); x.globalAlpha = 0.55; k.box(x, 0, 56, 960, 400, C.dark); x.globalAlpha = 1; k.text(x, 'Your new space,', 50, 230, 120, C.light); k.text(x, 'in 30 days', 50, 336, 120, C.light); k.box(x, 52, 366, 250, 66, C.main); k.text(x, 'Get a price', 177, 414, 46, C.onMain, 'center');
  ['Offices', 'Homes', 'Cafes'].forEach((word, i) => { photos[i + 1].fill(x, 40 + i * 300, 490, 280, 230); k.text(x, word, 40 + i * 300, 770, 50, C.dark); }); x.restore(); k.box(x, 0, 0, 960, 56, C.dark); k.text(x, 'STUDIO 75', 30, 42, 40, C.light); ['Work', 'Prices', 'Contact'].forEach((word, i) => k.text(x, word, 620 + i * 110, 40, 30, C.soft));
}

export const mount = scene(defaults, {beats: [1], lift: 150, stock: p => p.image ? [] : PICTURES.slice(0, 4)}, (k, p, s) => {
  const {C} = k, own = k.show(p.image, [0.5, 0]), photos = [1, 3, 0, 2].map(i => k.show({src: PICTURES[i]}, [0.5, 0.6])), laptop = s.group(), hinge = s.group(); let scroll = 0;
  const page = s.canvas(1440, 900, x => { x.save(); x.scale(1.5, 1.5); if (own.held) { const high = Math.max(600, (960 * own.height) / own.width); x.beginPath(); x.rect(0, 0, 960, 600); x.clip(); own.fill(x, 0, -Math.min(high - 600, 480) * scroll, 960, high); } else sample(k, x, scroll * 200, photos); x.restore(); }, true);
  const base = s.slab(12.4, 8, 0.5, s.canvas(1240, 800, x => { k.box(x, 0, 0, 1240, 800, C.soft); for (let row = 0; row < 5; row++) for (let key = 0; key < 13; key++) k.box(x, 96 + key * 81, 60 + row * 76, 70, 64, C.dark, 9); k.box(x, 430, 490, 380, 250, C.mute, 12); }), {r: 0.4, side: C.mute}); base.rotation.x = -PI / 2;
  const lid = s.slab(12.4, 8, 0.3, '#050507', {r: 0.4, side: C.mute, back: C.soft}), screen = s.flat(11.7, 7.3, 0.12, page); lid.position.y = 4; screen.position.z = 0.18; lid.add(screen); hinge.position.set(0, 0.25, -3.9); hinge.add(lid); laptop.add(base, hinge); s.scene.add(laptop); s.floor(-3.05);
  return t => {
    const open = glide(span(t, 0.25, 0.9)), near = glide(span(t, 1.75, 1.15)); scroll = clamp(glide(span(t, 2.6, 1.2))); hinge.rotation.x = mix(PI / 2 - 0.02, -0.2, open); laptop.position.y = -2.75; laptop.rotation.y = mix(-0.75, 0, glide(span(t, 0.4, 1.6))); laptop.scale.setScalar(0.82);
    s.camera.position.set(0, mix(9, 2, near), mix(31, 23.4, near)); s.camera.lookAt(0, mix(-0.5, 0.6, near), mix(0, -3, near));
    return {back: c => k.ground(c, C.light, C.main, 1100, 940), front: c => k.plate(c, plain(p.text, 26), 540, 1290, 136, C.dark, C.light, out(span(t, 1, 0.35)), 'center')};
  };
});
