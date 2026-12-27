import {REELS, clamp, entries, land, out, plain, range, scene, span, PI} from '/library/_shared/scene3d.js';

// Your reels stand on a ring that turns one reel at a time; the one in front steps out and its views land under it. For "my best
// videos", an agency, a series. Props: items (3 to 8 of {src, name, views, likes}), unit ("views"). times: when it turns to the next reel (up to 3).
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {items: REELS.map((src, i) => ({src, name: 'your.name', views: ['1.2 M', '840 K', '312 K', '2.1 M', '97 K', '560 K', '430 K', '128 K'][i], likes: ['96 K', '48 K', '22 K', '180 K'][i % 4]})), unit: 'views'};

const TURNS = [0.95, 1.85, 2.75];
export const mount = scene(defaults, {beats: TURNS, lift: 110}, (k, p, s) => {
  const {C} = k, items = entries(p.items, 8), n = Math.max(1, items.length), slots = 8, away = 6.9, ring = s.group(), faces = items.map(item => s.reel(item)), turns = TURNS.slice(0, n - 1);
  s.scene.add(ring); s.floor(-5.2, 0.5);
  const cards = range(slots).map(i => {
    const card = s.slab(4.5, 7.93, 0.34, faces[i % n] ?? C.grey, {r: k.lean ? 0.12 : 0.42, side: i % 2 ? C.other : C.light, back: i % 2 ? C.step : C.grey}), arm = s.group(card);
    arm.rotation.y = (i / slots) * 2 * PI; ring.add(arm); return card;
  });
  return t => {
    const e = land(span(t, 0, 0.7)), at = turns.reduce((sum, when) => sum + land(span(t, when, 0.5)), 0), front = Math.round(at);
    ring.rotation.set(0.1, (-at / slots) * 2 * PI - (1 - e) * 1.6, 0); ring.position.set(0, -0.2 - (1 - e) * 14, -6.4);
    cards.forEach((card, i) => { const near = i === front ? clamp(1 - Math.abs(at - front) * 2) : 0; card.position.z = away + near * 0.9; card.scale.setScalar(1 + near * 0.1); });
    const views = plain(items[front]?.views, 10), since = front ? turns[front - 1] + 0.3 : 0.45;
    return {back: c => k.ground(c, C.dark, C.grey, 1290, 1130), front: c => k.plate(c, views && `${views} ${plain(p.unit, 12)}`.trim(), 540, 1316, 124, C.main, C.onMain, out(span(t, since, 0.3)), 'center')};
  };
});
