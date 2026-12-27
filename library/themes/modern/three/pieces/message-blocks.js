import {fall, land, list, plain, scene, span} from '/library/_shared/scene3d.js';

// Heavy speech bubbles turn over into place on your chest, one for each thing said. For questions and words of clients. Props: items (1 to
// 3 short lines, word for word from the speech). times: when each is said.
export const meta = {duration: 4, live: true};
export const defaults = {items: ['Do you ship?', 'I want two!', 'Here in a day']};

const PLACES = [[-1.3, -2.4, 0.2], [1.3, -3.95, 0.85], [-1, -5.5, 1.5]];
export const mount = scene(defaults, {layer: 'front', beats: PLACES.map(place => place[2]), leave: 3.5}, (k, p, s) => {
  const {C} = k, {T} = s, wide = 6.6, high = 1.6, bubbles = list(p.items, 3).map(line => plain(line, 26)).filter(Boolean).map((line, i) => {
    const mine = i === 1, colour = mine ? (C.other === C.main ? C.main : C.dark) : C.light, side = mine ? 1 : -1, bubble = s.group(), body = new T.Mesh(new T.ExtrudeGeometry(s.outline(wide, high, k.lean ? 0.12 : 0.5), {depth: 0.9, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 3}), s.material(colour)); body.position.z = -0.5;
    const tail = new T.Shape(); tail.moveTo(side * 1.4, -high / 2 + 0.1).lineTo(side * 2.5, -high / 2 + 0.1).lineTo(side * 2.7, -high / 2 - 0.65).closePath(); const tip = new T.Mesh(new T.ExtrudeGeometry(tail, {depth: 0.75, bevelEnabled: false}), s.material(colour)); tip.material.side = T.DoubleSide; tip.position.z = -0.45;
    const words = s.lit(wide, high, s.canvas(990, 240, x => k.text(x, line, 495, 120 + (k.sizeFor(186) * k.cap) / 2, 186, C.on(colour), 'center', 900))); words.material.transparent = true; words.position.z = 0.5; bubble.add(body, tip, words); s.scene.add(bubble); return {bubble, side, at: PLACES[i]};
  });
  return (t, now) => {
    bubbles.forEach(({bubble, side, at: [x, y, when]}, i) => { const q = land(span(t, when, 0.5)), gone = fall(span(t, 3.5 + i * 0.05, 0.35)); bubble.position.set(x + gone * side * 12, y - (1 - q) * 6, 1); bubble.rotation.set((1 - q) * 1.4 - 0.12, side * -0.3 + Math.sin(now * 1.3 + i) * 0.05, 0); s.size(bubble, q * 0.9); });
    return {};
  };
});
