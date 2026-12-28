// A box opens and the thing rises out of it, then its price. Props: images (one of the user's own), label (on the box, two words), price.
// times: when it opens, when the price is said.
import {PI, glide, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], label: 'Bread and coffee', price: '29 €'};

export const mount = solid(defaults, {
  beats: [.5, 1.7],
  build(k, p, s) {
    s.floor(-5, .26); const a = 5.4, h = 3.6, face = s.face(a, h, (W, H) => k.R(0, 0, W, H, k.white) + k.R(13, H - 40, W - 26, 1.4, k.K) + k.T(13, H - 15, p.label, 21, k.K, {fit: W - 26})), walls = [[0, a / 2, 0], [0, -a / 2, 0], [a / 2, 0, PI / 2], [-a / 2, 0, PI / 2]].map(([x, z, turn], i) => { const m = s.put(s.board(a, h, .12, i ? k.white : face, k.side, k.side), x, -h / 2, z); m.rotation.y = turn; return m; });
    const lids = [-1, 1].map(d => { const m = s.block(a / 2, .1, a, k.white); m.position.x = -d * a / 4; return s.put(s.group(m), d * a / 2, .02, 0); }), all = s.add(s.put(s.group(...walls, ...lids), 0, -1.35, 0)), thing = s.add(s.board(3.7, 4.7, .14, s.photo(0, 3.7, 4.7), k.edge, s.photo(0, 3.7, 4.7))); all.rotation.y = .35;
    return (t, now) => { const q = glide(part(t, .5, .6)), up = soft(part(t, .95, 1)); lids[0].rotation.z = 2.2 * q; lids[1].rotation.z = -2.2 * q; thing.visible = up > 0; thing.position.y = mix(-3.8, 1.9, up); thing.rotation.y = .35 - .45 * glide(part(now, 1.1, 1.8)); s.camera.position.set(0, 6, 25); s.camera.lookAt(0, -.4, 0); return {front: k.up(284, 133, p.price, 63, k.K, t, 1.7, {a: 'end'})}; };
  },
});
