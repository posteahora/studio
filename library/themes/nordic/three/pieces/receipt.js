// A price list unrolls like a receipt. Props: title, items (three to five names), prices (one for each), notes (two short lines at its foot).
import {PI, glide, mix, part, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {title: 'Bread and coffee', items: ['Coffee', 'Croissant', 'Juice', 'Cake', 'Sandwich'], prices: ['1.60', '2.80', '3.10', '3.90', '4.50'], notes: ['every day', 'from 8 to 14']};

export const mount = solid(defaults, {
  build(k, p, s) {
    const {T} = s, w = 5.6, long = 15, n = 90, rows = p.items.filter(Boolean); s.wall(-3, .2);
    const face = s.face(w, long, (W, H) => k.R(0, 0, W, H, k.white) + k.T(13, 37, p.title, 24, k.K, {fit: W - 26}) + k.R(13, 50, W - 26, 1.4, k.K) + rows.map((name, i) => k.T(13, 90 + i * 43, name, 22, k.K, {fit: 104}) + k.T(W - 13, 90 + i * 43, p.prices[i], 22, k.K, {a: 'end', fit: 48}) + k.R(13, 103 + i * 43, W - 26, .5, k.K, .4)).join('') + p.notes.map((s2, i) => k.S(13, 106 + rows.length * 43 + i * 19, s2, k.K, 'start', 1, {fit: W - 26, w: 400})).join(''));
    const g = new T.PlaneGeometry(w, long, 1, n), sheet = s.add(new T.Mesh(g, new T.MeshLambertMaterial({map: face, side: T.DoubleSide}))), roll = s.add(new T.Mesh(new T.CylinderGeometry(1, 1, w, 32), s.material(k.white))); sheet.castShadow = sheet.receiveShadow = roll.castShadow = true; sheet.frustumCulled = false; roll.rotation.z = PI / 2; s.add(s.rod([-12, 6.4, 0], [12, 6.4, 0], .05));
    return (_, now) => {
      const q = glide(part(now, .15, 2)), down = .4 + q * 11.2, r = .28 + .55 * (1 - q), at = g.attributes.position;
      for (let i = 0; i <= n; i++) { const d = i / n * long, a = (d - down) / r, hangs = d < down, y = hangs ? 6.4 - d : 6.4 - down - r * Math.sin(a) * (1 - a * .012), z = hangs ? .12 + .12 * Math.sin(d * .5 + now * 2) * q : .12 + r - r * Math.cos(a) * (1 - a * .012); for (const j of [0, 1]) { at.setY(i * 2 + j, y); at.setZ(i * 2 + j, z); } }
      at.needsUpdate = true; g.computeVertexNormals(); roll.visible = q < .97; roll.scale.set(r * .9, 1, r * .9); s.put(roll, 0, 6.4 - down, r + .12); s.camera.position.set(mix(-7, 3.5, glide(part(now, 0, 3.2))), 1.5, 25.5); s.camera.lookAt(0, .9, 0);
    };
  },
});
