import {entries, fall, glide, land, out, plain, range, scene, span, PI} from '/library/_shared/scene3d.js';
import {photo} from '/library/_shared/samples.js';

// A curved screen of tiles builds up behind you and flips to a second picture. For a place, a project, a graph you talk about. Give the
// entry "behind": "around". Props: items (1 or 2 of {src, text}). times: when the second picture comes.
export const meta = {duration: 4, live: true, wraps: true};
export const defaults = {items: [{src: photo('living-room-before'), text: 'Before'}, {src: photo('living-room-coral'), text: 'Now'}]};

const ACROSS = 6, DOWN = 5, W = 13, H = 11;
export const mount = scene(defaults, {layer: 'behind', beats: [1.9], leave: 3.6}, (k, p, s) => {
  const {C} = k, {T} = s, items = entries(p.items, 2), two = items.length > 1, maps = [0, 1].map(i => s.photo(items[two ? i : 0], 1300, 1100, {focus: [0.5, 0.5]})), wall = s.group(); s.scene.add(wall);
  const tiles = range(ACROSS).flatMap(x => range(DOWN).map(y => {
    const w = W / ACROSS, h = H / DOWN, tile = s.group(), a = (x - (ACROSS - 1) / 2) * 0.17;
    maps.forEach((map, j) => { const plane = new T.PlaneGeometry(w - 0.05, h - 0.05), uv = plane.attributes.uv; for (let v = 0; v < uv.count; v++) uv.setXY(v, (x + uv.getX(v)) / ACROSS, (y + uv.getY(v)) / DOWN); const m = new T.Mesh(plane, new T.MeshBasicMaterial({map})); m.rotation.y = j * PI; m.position.z = j ? -0.02 : 0.02; tile.add(m); });
    tile.position.set(Math.sin(a) * 13, (y - (DOWN - 1) / 2) * h, (1 - Math.cos(a)) * 13); wall.add(tile); return {tile, x, y, a: -a};
  }));
  return (t, now) => {
    const gone = fall(span(t, 3.6, 0.35)), second = two && t >= 2.2; wall.position.set(0, 3.4, -6); wall.rotation.y = Math.sin(now * 0.5) * 0.06;
    for (const {tile, x, y, a} of tiles) { const order = (4 - y) * 0.05; s.size(tile, land(span(t, 0.1 + x * 0.05 + order, 0.4)) * (1 - gone)); tile.rotation.y = a + (two ? glide(span(t, 1.9 + x * 0.06 + order * 0.8, 0.5)) * PI : 0); }
    return {front: c => k.plate(c, plain(items[second ? 1 : 0]?.text, 20), 90, 1300, 136, C.main, C.onMain, out(span(t, second ? 2.35 : 0.6, 0.35)) * (1 - gone))};
  };
});
