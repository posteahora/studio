import {entries, fall, glide, list, mix, number, clamp, out, plain, scene, span} from '/library/_shared/scene3d.js';

// A plan stands up into rooms and the furniture drops in. For homes on sale, a renovation, furniture. Props: value and unit (the area), note
// (the rooms), walls (up to 24 of [x1, y1, x2, y2] in metres, from the user's plan), things (up to 16 of {kind, x, y, turn}; kind is bed, sofa, table, kitchen, wardrobe or chair). Without walls it is a sample flat, not theirs. times: when the area is said.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {value: 48, unit: 'm²', note: 'two rooms', walls: [[0, 0, 7, 0], [7, 0, 7, 8], [7, 8, 4.2, 8], [2.6, 8, 0, 8], [0, 8, 0, 0], [3.9, 0, 3.9, 3], [0, 3.9, 1.9, 3.9], [3.4, 3.6, 5, 3.6], [6, 3.6, 7, 3.6]],
  things: [{kind: 'bed', x: 1.7, y: 1.5}, {kind: 'table', x: 5.7, y: 0.6}, {kind: 'wardrobe', x: 6.5, y: 2.1, turn: 90}, {kind: 'sofa', x: 0.8, y: 6.1, turn: 90}, {kind: 'table', x: 2.4, y: 6.1, turn: 90}, {kind: 'kitchen', x: 5.6, y: 6}, {kind: 'chair', x: 4.5, y: 5.6}, {kind: 'chair', x: 4.5, y: 6.6}]};

export const mount = scene(defaults, {beats: [2.4], lift: 130}, (k, p, s) => {
  const {C} = k, flat = s.group(), walls = list(p.walls, 24, defaults.walls).filter(Array.isArray).map(w => [0, 1, 2, 3].map(i => clamp(number(w[i]), -200, 200))), xs = walls.flatMap(w => [w[0], w[2]]), ys = walls.flatMap(w => [w[1], w[3]]), [left, top] = [Math.min(...xs, 0), Math.min(...ys, 0)], [wide, long] = [Math.max(1, Math.max(...xs, 1) - left), Math.max(1, Math.max(...ys, 1) - top)], q = Math.min(11 / wide, 13 / long);
  const X = x => (x - left - wide / 2) * q, Z = y => (y - top - long / 2) * q; s.scene.add(flat); flat.add(s.put(s.block(wide * q + 0.3, 0.3, long * q + 0.3, '#E3D6C3'), 0, -0.15, 0));
  const stood = walls.map(([x1, y1, x2, y2]) => { const len = Math.hypot(x2 - x1, y2 - y1) * q, wall = s.block(len + 0.3, 2.7, 0.3, [C.light, C.light, C.dark, C.light, C.light, C.light]); wall.position.set((X(x1) + X(x2)) / 2, 0, (Z(y1) + Z(y2)) / 2); wall.rotation.y = -Math.atan2(y2 - y1, x2 - x1); flat.add(wall); return wall; });
  const KINDS = {bed: [[2, 0.55, 2.1, C.other], [2, 0.85, 0.35, C.light, -1]], sofa: [[2.2, 0.55, 0.95, C.grey], [2.2, 1.05, 0.3, C.grey, -0.5]], table: [[1.3, 0.5, 0.8, C.step]], kitchen: [[1.6, 0.8, 2, '#8A6A48']], wardrobe: [[1.8, 1.4, 0.65, C.soft]], chair: [[0.5, 0.55, 0.5, C.other]]};
  const things = list(p.things, 16, p.walls === defaults.walls ? defaults.things : []).map(entry => entries([entry], 1)[0]).filter(thing => typeof thing.kind === 'string' && Object.hasOwn(KINDS, thing.kind)).map(({kind, x, y, turn}) => {
    const thing = s.group(...KINDS[kind].map(([w, h, d, colour, back = 0]) => s.put(s.block(w * q, h * q * 0.8, d * q, colour), 0, h * q * 0.4, back * q))); thing.position.set(X(clamp(number(x), -200, 200)), 0, Z(clamp(number(y), -200, 200))); thing.rotation.y = (-number(turn) * Math.PI) / 180; flat.add(thing); return thing;
  });
  return t => {
    const e = out(span(t, 0.05, 0.5)), turn = mix(-0.9, 0.35, glide(span(t, 0.2, 3.6))), up = mix(1.35, 0.86, glide(span(t, 0.2, 1.8))), far = 32; s.size(flat, 0.8 * e); flat.position.y = -1;
    stood.forEach((wall, i) => { const h = Math.max(0.02, glide(span(t, 0.7 + i * Math.min(0.07, 0.7 / stood.length), 0.55))); wall.scale.y = h; wall.position.y = 1.35 * h; });
    things.forEach((thing, i) => { const down = span(t, 1.6 + i * Math.min(0.07, 0.9 / things.length), 0.35); thing.visible = down > 0; thing.position.y = (1 - fall(down)) * 9; });
    s.camera.position.set(Math.sin(turn) * Math.cos(up) * far, Math.sin(up) * far, Math.cos(turn) * Math.cos(up) * far); s.camera.lookAt(0, -1, 0);
    const area = `${Math.round(number(p.value) * glide(span(t, 2.4, 0.6)))} ${plain(p.unit, 6)}`.trim(), note = plain(p.note, 20);
    return {back: c => k.ground(c, C.dark, C.grey, 1430, 1250), front: c => k.plate(c, note ? `${area}, ${note}` : area, 540, 1310, 130, C.main, C.onMain, out(span(t, 2.4, 0.35)), 'center')};
  };
});
