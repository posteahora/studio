// A cube turns a new side with every point: a picture of the user's and its name. A full screen.
// Props: images (three or four), title, names (three or four). times: each side.
import {PI, glide, mix, part, solid} from '../../solid.js';

export const meta = {duration: 4.4, opens: true, says: true};
export const defaults = {images: [], title: 'Four things to film', names: ['The place', 'The hands', 'The dish', 'The guests']};

export const mount = solid(defaults, {
  beats: [.2, 1.2, 2.2, 3.2],
  build(k, p, s) {
    s.ground(-6.6); const n = Math.min(4, Math.max(2, p.names.length)), u = 6.4, side = i => s.drawnOn(i, u, u, (W, H) => k.R(0, H - 50, W, 50, k.toys[i % 4]) + k.line([[0, H - 50], [W, H - 50]], k.K, 4) + k.T(W / 2, H - 25 + k.mid(32), k.caps(p.names[i % n]), 32, k.on(k.toys[i % 4]), {a: 'middle', fit: W - 20}), {how: k.black ? undefined : 'colour'}), cube = s.add(s.box(u, u, u, [side(1), side(3), k.toys[0], k.toys[1], side(0), side(2)], {edge: .17}));
    return (t, now) => {
      let turn = 0, hop = 0; for (let i = 1; i < n; i++) { const q = part(t, .2 + i - .3, .5); turn += glide(q); hop += Math.sin(q * PI); } const q = part(t, 0, .4); cube.position.set(0, mix(14, -3.3, q * q) + hop * 1.4, 0); cube.rotation.set(0, -turn * PI / 2 + .12 * Math.sin(now * .8), 0); s.look([0, 3, 27], [0, -1.4, 0]); return {front: k.head(p.title, t)};
    };
  },
}, {exact: ['names']});
