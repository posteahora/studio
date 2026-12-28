import {PICTURES, entries, glide, out, plain, range, scene, span, PI} from '/library/_shared/scene3d.js';

// One full-frame picture turns into the next, slat by slat, like an old street billboard. For before and after, or two or three kinds
// of what you do. Props: items (2 or 3 of {src, text}). times: when each new picture comes (1 or 2).
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {items: [{src: PICTURES[1], text: 'Homes'}, {src: PICTURES[2], text: 'Cafes'}, {src: PICTURES[3], text: 'Kitchens'}]};

const TURNS = [1, 2.55], SLATS = 6;
export const mount = scene(defaults, {beats: TURNS}, (k, p, s) => {
  const {C} = k, {T} = s, items = entries(p.items, 3), n = Math.max(1, items.length), wide = 10.9 / SLATS, deep = wide / 2 / Math.tan(PI / 3);
  const faces = range(3).map(i => items[i % n]).map(item => s.photo(item, 1080, 1920));
  const slats = range(SLATS).map(i => {
    const slat = s.group();
    faces.forEach((map, j) => {
      const plane = new T.PlaneGeometry(wide - 0.03, 19.4), uv = plane.attributes.uv; for (let v = 0; v < uv.count; v++) uv.setX(v, (i + uv.getX(v)) / SLATS);
      const face = new T.Mesh(plane, s.material(map)), arm = s.group(face); face.position.z = deep; arm.rotation.y = (j * 2 * PI) / 3; slat.add(arm);
    });
    slat.position.set((i - (SLATS - 1) / 2) * wide, 0, -deep); s.scene.add(slat); return slat;
  });
  return t => {
    slats.forEach((slat, i) => { slat.rotation.y = (-(glide(span(t, TURNS[0] + i * 0.09, 0.7)) * (n > 1) + glide(span(t, TURNS[1] + (SLATS - 1 - i) * 0.09, 0.7)) * (n > 2)) * 2 * PI) / 3; });
    const now = Math.min(n - 1, t < 1.35 ? 0 : t < 2.95 ? 1 : 2), since = [0.25, 1.75, 3.3][now];
    return {back: c => k.ground(c, C.dark), front: c => k.plate(c, plain(items[now]?.text, 18), 90, 1230, 150, now === 1 ? C.dark : C.main, now === 1 ? C.light : C.onMain, out(span(t, since, 0.35)))};
  };
});
