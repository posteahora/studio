// Three shelves fill up with pictures: a collection, a range of goods, a portfolio. Props: images (six to nine of the user's own).
import {PI, glide, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: []};

export const mount = solid(defaults, {
  build(k, p, s) {
    s.wall(-1.6, .22); const boards = [], cards = [];
    [4.6, -.4, -5.4].forEach((y, r) => { boards.push(s.add(s.put(s.block(9.4, .09, 2.2, k.K), .6, y, -.4))); [[-2.7, 2.6, 3.4], [.7, 2.2, 2.8], [3.7, 2.5, 3.3]].forEach(([x, w, h], j) => { const m = s.board(w, h, .12, s.photo(r * 3 + j, w, h)); m.position.y = h / 2; const g = s.add(s.put(s.group(m), x, y, -.5)); g.rotation.x = -.13; cards.push({g, y: y + .05, r, j}); }); });
    return (_, now) => {
      boards.forEach((b, r) => { b.scale.x = Math.max(.001, glide(part(now, r * .15, .6))); b.position.x = .6 + 4.7 * (1 - b.scale.x); });
      for (const {g, y, r, j} of cards) { const q = part(now, .45 + r * .22 + j * .12, .55), down = q < .7 ? (q / .7) ** 2 : 1 - .03 * Math.sin((q - .7) / .3 * PI); g.visible = q > 0; g.position.y = y + 1.2 * (1 - down); s.size(g, soft(q)); g.rotation.z = (1 - soft(q)) * .12 * (j - 1); }
      s.camera.position.set(mix(-4, 2.5, glide(part(now, 0, 3.2))), 1.5, 28.5); s.camera.lookAt(.45, -.6, 0);
    };
  },
});
