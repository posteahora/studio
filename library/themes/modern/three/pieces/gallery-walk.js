import {PICTURES, entries, glide, mix, out, plain, range, scene, span, PI} from '/library/_shared/scene3d.js';

// The camera walks through a gallery of your work and stops at one picture. For "look at what we did", an exhibition of projects.
// Props: items (3 to 10 of {src}; the walk stops at the first one), text (the plate at the stop). times: when it stops.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {items: PICTURES.map(src => ({src})), text: 'North Cafe, 2026'};

const STOP = 3;
export const mount = scene(defaults, {beats: [2.9], flow: true}, (k, p, s) => {
  const {C} = k, {T} = s, items = entries(p.items, 10), n = Math.max(1, items.length), {scene: room, camera} = s;
  for (const x of [-7.4, 7.4]) room.add(s.put(s.block(0.1, 16, 120, C.grey), x, 0, -46));
  room.add(s.put(s.block(15, 0.1, 120, C.soft), 0, -6.2, -46), s.put(s.block(15, 0.1, 120, C.dark), 0, 7.4, -46));
  for (const i of range(12)) { room.add(s.put(s.lit(1.2, 5, C.light), 0, 7.3, 8 - i * 9)); room.children.at(-1).rotation.x = PI / 2; const gleam = s.lit(14.8, 1.2, C.pale); gleam.rotation.x = -PI / 2; room.add(s.put(gleam, 0, -6.14, 8 - i * 9)); }
  range(10).forEach(i => {
    const right = i % 2, frame = s.slab(7.4, 8.2, 0.4, s.photo(items[(i - STOP + 10 * n) % n], 666, 738, {ground: i % 3 === 1 ? C.main : C.light, inset: [31, 31, 604, 676]}), {side: C.dark});
    frame.position.set(right ? 6.9 : -6.9, 0.5, -2 - i * 5.6); frame.rotation.y = right ? -PI / 2 : PI / 2; room.add(frame);
  });
  return t => {
    const walk = glide(span(t, 0, 3)), turn = glide(span(t, 1.7, 1.3)); camera.position.set(mix(0, -5, turn), 0, mix(16, -14.2, walk)); camera.rotation.set(0, mix(0, -1.2, turn), 0); camera.fov = 62;
    return {back: c => k.ground(c, C.dark), front: c => k.plate(c, plain(p.text, 26), 90, 1306, 130, C.main, C.onMain, out(span(t, 2.9, 0.35)))};
  };
});
