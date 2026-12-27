import {PICTURES, REELS, entries, fall, land, scene, span} from '/library/_shared/scene3d.js';

// Windows float round you: two behind the shoulders, two in front of the chest. For "all my work on one screen", tools, marketing. Give the
// entry "behind": "around". Props: items (2 to 4 of {src}: screenshots, photos or a clip; the last one is upright).
export const meta = {duration: 4, live: true, wraps: true};
export const defaults = {items: [{src: PICTURES[1]}, {src: PICTURES[3]}, {src: PICTURES[5]}, {src: REELS[1]}]};

// width, height, x, y, depth, turn, when it comes
const PLACES = [[6.6, 4.1, -3.1, 5.2, -5, 0.35, 0.1], [5, 3.8, 3.6, 2.9, -3.4, -0.4, 0.22], [4.2, 5.2, -2.85, -3.7, 3, 0.4, 0.34], [3.2, 5.2, 2.95, -4.1, 3.4, -0.4, 0.46]];
export const mount = scene(defaults, {layer: 'around', beats: [], leave: 3.55}, (k, p, s) => {
  const {C} = k, items = entries(p.items, 4), windows = PLACES.slice(0, Math.max(1, items.length)).map(([w, h, ...at], i) => {
    const W = Math.round(w * 130), H = Math.round(h * 130), bar = 65, map = s.photo(items[i], W, H + bar, {inset: [0, bar, W, H], over: x => { k.box(x, 0, 0, W, bar, C.dark); [C.main, C.soft, C.mute].forEach((dot, j) => k.box(x, 26 + j * 38, 21, 23, 23, dot, 12)); }});
    const window_ = s.slab(w, h + 0.5, 0.18, map, {r: k.lean ? 0.06 : 0.22, side: i % 2 ? C.other : C.light}); s.scene.add(window_); return {window_, at};
  });
  return (t, now) => {
    windows.forEach(({window_, at: [x, y, z, turn, when]}, i) => { const q = land(span(t, when, 0.55)), gone = fall(span(t, 3.55 + i * 0.05, 0.35)); window_.position.set(x * (1 + (1 - q) * 1.6 + gone * 2), y + Math.sin(now * 1.5 + i * 1.7) * 0.16, z); window_.rotation.set(Math.sin(now * 1.2 + i) * 0.03, turn + (1 - q) * turn * 2.5 + Math.sin(now + i) * 0.05, 0); window_.scale.setScalar(0.84); });
    return {};
  };
});
