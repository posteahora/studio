import {PICTURES, entries, land, plain, scene, span, PI} from '/library/_shared/scene3d.js';

// A cube that turns to its next side on the word: every side a picture and a step. For two to four steps, services, days of a course.
// Props: items (2 to 4 of {src, text}). times: when it turns to each next side.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {items: ['One idea', 'One day', 'One edit', 'Four posts'].map((text, i) => ({src: PICTURES[[1, 2, 3, 5][i]], text}))};

const TURNS = [1.15, 2.15, 3.1];
export const mount = scene(defaults, {beats: TURNS, lift: 60}, (k, p, s) => {
  const {C} = k, items = entries(p.items, 4), n = Math.max(1, items.length);
  const face = i => { const odd = i % 2, at = i % n, text = plain(items[at]?.text, 18), on = odd ? C.light : C.onMain; return s.photo(items[at], 800, 800, {inset: [0, 0, 800, 660], focus: [0.5, 0.35], over: x => { k.poly(x, [[0, k.edge(640, 520)], [800, k.edge(520, 640)], [800, 800], [0, 800]], odd ? C.dark : C.main); k.text(x, String(at + 1), 50, 770, 190, odd ? C.main : C.onMain); k.text(x, text, 170, 756, 104, on, 'left', 590); }}); };
  const sides = [0, 1, 2, 3].map(face), cube = s.block(7.6, 7.6, 7.6, [sides[1], sides[3], C.main, C.step, sides[0], sides[2]]), tilt = s.group(cube); s.scene.add(tilt); s.floor(-6.6, 0.45);
  return t => {
    const at = TURNS.slice(0, n - 1).reduce((sum, when) => sum + land(span(t, when, 0.6)), 0), hop = TURNS.slice(0, n - 1).reduce((y, when) => y + Math.sin(span(t, when, 0.5) * PI), 0);
    cube.rotation.y = (-at * PI) / 2 - 0.42; tilt.rotation.x = 0.2; tilt.position.set(0, 0.2 + hop * 0.9, -5.5); s.size(tilt, land(span(t, 0.05, 0.6)));
    return {back: c => k.ground(c, C.light, C.main, 1240, 1060)};
  };
});
