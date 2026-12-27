import {FACES, PICTURES, entries, fall, mix, out, range, scene, span, PI} from '/library/_shared/scene3d.js';

// Your photos circle round you and pass behind the head, never over the face. For many clients, many works, years of it. Give the entry
// "behind": "around". Props: items (4 to 14 of {src}).
export const meta = {duration: 4, live: true, wraps: true};
export const defaults = {items: [...PICTURES, ...FACES.slice(0, 2)].map(src => ({src}))};

const CARDS = 14;
export const mount = scene(defaults, {layer: 'around', beats: [], leave: 3.5}, (k, p, s) => {
  const {C} = k, items = entries(p.items, CARDS), n = Math.max(1, items.length), photos = items.map((item, i) => s.photo(item, 432, 544, {ground: i % 3 === 1 ? C.main : C.light, inset: [22, 22, 388, 424], focus: [0.5, 0.25]}));
  const cards = range(CARDS).map(i => { const card = s.slab(2.7, 3.4, 0.14, photos[i % n] ?? C.grey, {side: i % 3 === 1 ? C.step : C.soft, back: photos[i % n] ?? C.grey, r: k.lean ? 0 : 0.15}); s.scene.add(card); return card; });
  return (t, now) => {
    const e = out(span(t, 0, 0.8)), gone = fall(span(t, 3.5, 0.45));
    cards.forEach((card, i) => { const angle = i * 0.92 - now * 1.25, far = 6.1 * mix(0.3, 1, e) * (1 + gone); card.position.set(Math.sin(angle) * far * 0.86, (i / 13 - 0.5) * 5.4 + Math.min(now, 5) * 0.35 - 0.4 - 4.9 * Math.cos(angle) - (1 - e) * 9 + gone * 12, Math.cos(angle) * far - 1); card.rotation.set(0, angle, 0.07); s.size(card, e); });
    return {};
  };
});
