import {REELS, entries, fall, land, out, plain, scene, span} from '/library/_shared/scene3d.js';

// Three of your reels stand on your chest and the best one steps forward. For your own videos, when the face has to stay in view. Props: items
// (3 of {src, name, views, likes}, the best one first), unit ("views"). times: when the best one steps forward.
export const meta = {duration: 4, live: true};
export const defaults = {items: ['1.2 M', '312 K', '76 K'].map((views, i) => ({src: REELS[i + 1], name: 'your.name', views})), unit: 'views'};

export const mount = scene(defaults, {layer: 'front', beats: [1.35], leave: 3.55}, (k, p, s) => {
  const {C} = k, items = entries(p.items, 3), cards = [[0, 0, 0.1], [-2.7, 0.38, 0.35], [2.7, -0.38, 0.5]].slice(0, Math.max(1, items.length)).map(([x, turn, when], i) => { const card = s.slab(2.8, 4.93, 0.3, items[i] ? s.reel(items[i]) : C.grey, {r: k.lean ? 0.1 : 0.34, side: i ? C.light : C.other}); s.scene.add(card); return {card, x, turn, when}; }), views = plain(items[0]?.views, 10);
  return (t, now) => {
    cards.forEach(({card, x, turn, when}, i) => { const q = land(span(t, when, 0.55)), gone = fall(span(t, 3.55 + i * 0.05, 0.35)), near = i ? 0 : land(span(t, 1.35, 0.5)); card.position.set(x * q, -4.45 - (1 - q) * 9 - gone * 10 + near * 0.3, i ? 0 : 2.2 + near * 1.2); card.rotation.set(-0.1, turn + Math.sin(now * 1.2 + i) * 0.05 + (1 - q) * Math.sign(x), x * -0.02); });
    return {front: c => k.plate(c, views && `${views} ${plain(p.unit, 12)}`.trim(), 540, 1500, 100, C.dark, C.light, out(span(t, 1.5, 0.3)) * (1 - span(t, 3.45, 0.2)), 'center')};
  };
});
