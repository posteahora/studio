import {PICTURES, clamp, entries, glide, land, mix, number, out, plain, scene, span} from '/library/_shared/scene3d.js';

// A screen of your app comes apart: its parts lift off one by one and are named. For "how it works", design, a tutorial. Props: image (a tall
// screenshot), items (1 to 3 of {text, from, to}: a part's name, and where it is in the picture, 0 the top edge to 1 the bottom one). times: when each part is named.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {image: '', items: [{text: 'photo', from: 0.08, to: 0.36}, {text: 'price', from: 0.4, to: 0.69}, {text: 'one button', from: 0.76, to: 0.89}]};

function sample(k, x, photo) {
  const {C} = k; k.box(x, 0, 0, 640, 1100, C.dark); k.text(x, '9:41', 40, 60, 36, C.light); photo.fill(x, 40, 88, 560, 308, 34); k.box(x, 40, 440, 560, 319, C.light, 34); k.text(x, 'Breakfast', 74, 540, 92, C.dark); k.text(x, 'With you in 25 min', 74, 598, 50, C.mute);
  ['Sweet', 'Savoury', 'Coffee'].forEach((word, i) => { k.box(x, 70 + i * 170, 640, 156, 76, i ? C.pale : C.dark, 38); k.text(x, word, 148 + i * 170, 694, 48, i ? C.dark : C.light, 'center', 140); }); k.box(x, 40, 836, 560, 143, C.other, 34); k.text(x, 'Order  $12', 320, 936, 92, C.on(C.other), 'center');
}

const NAMED = [1.15, 1.45, 1.75];
export const mount = scene(defaults, {beats: NAMED, leave: 3.25, stock: p => p.image ? [] : [PICTURES[5]]}, (k, p, s) => {
  const {C} = k, own = k.show(p.image, [0.5, 0]), photo = k.show({src: PICTURES[5]}), all = s.group(), W = 6.4, high = own.held ? clamp((W * own.height) / own.width, 6, 12.6) : 11, H = Math.round(high * 100);
  const paint = x => own.held ? own.fill(x, 0, 0, 640, H) : sample(k, x, photo), items = entries(p.items, 3), bands = items.map(({from, to}, i) => {
    const a = clamp(number(from ?? i / items.length)), b = clamp(number(to ?? (i + 1) / items.length)); return {top: Math.min(a, b), tall: Math.max(0.04, Math.abs(b - a))};
  });
  // where a part has lifted off, the screen is left empty
  const base = s.slab(W, high, 0.24, s.canvas(640, H, x => { paint(x); for (const {top, tall} of bands) k.box(x, 40, top * H, 560, tall * H, C.grey, 34); }, own.moving), {r: 0.35, side: C.grey}); all.add(base); s.scene.add(all);
  const parts = items.map(({text}, i) => {
    const {top, tall} = bands[i], h = Math.max(24, Math.round(tall * H)), part = s.slab(5.6, tall * high, 0.24, s.canvas(560, h, x => { x.save(); x.translate(-40, -top * H); paint(x); x.restore(); }, own.moving), {r: Math.min(0.35, (tall * high) / 3), side: [C.other, C.soft, C.step][i]});
    part.position.y = (0.5 - top - tall / 2) * high; all.add(part); return {part, text: plain(text, 18)};
  });
  const pale = C.other !== C.main; // a main colour as light as the ground: every name on the dark one
  return t => {
    const e = out(span(t, 0.05, 0.6)), apart = land(span(t, 0.75, 0.7)) - glide(span(t, 3.25, 0.5)), shown = 1 - span(t, 3.2, 0.2); all.rotation.set(-0.5 * apart, mix(0, -0.6, apart), 0.14 * apart); all.scale.setScalar(1 - 0.1 * apart); all.position.set(2.3 * apart, 0.3 - (1 - e) * 18, -2);
    base.position.z = -1.6 * apart; parts.forEach(({part}, i) => { part.position.z = 0.3 + (1.7 + i * 1.8) * apart; });
    const spots = [[760, 560], [90, 1270], [540, 1370]];
    return {back: c => k.ground(c, C.light, C.pale, 1400, 1180), front: c => parts.forEach(({text}, i) => k.plate(c, text, ...spots[i], 100, i === 2 || pale ? C.dark : C.main, i === 2 || pale ? C.light : C.onMain, out(span(t, NAMED[i], 0.3)) * shown))};
  };
});
