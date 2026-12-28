// Nine slats turn round one after another and one picture becomes the other. Props: images (two of the user's own: before, after), names (a word for
// each). times: when the second is said.
import {PI, glide, mix, part, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], names: ['Before', 'After']};

export const mount = solid(defaults, {
  beats: [1.2],
  build(k, p, s) {
    const n = 9, w = 9.6 / n, h = 13; s.wall(-3, .18); const strip = (side, i) => s.face(w, h, (W, H) => k.ph(side, -i * W, 0, W * n, H, 1, .12));
    const all = s.add(s.group()), slats = k.range(n).map(i => { const m = s.board(w - .03, h, .14, strip(0, i), k.edge, strip(1, i)); m.position.x = -4.8 + w * (i + .5); all.add(m); return m; }); all.position.y = .4;
    return (t, now) => { slats.forEach((m, i) => { m.rotation.y = PI * glide(part(t, .8 + i * .09, .9)); }); all.rotation.y = mix(-.3, .12, glide(part(now, 0, 3))); return {front: k.T(43, 483, p.names[0], 43, k.W, {o: 1 - part(t, .9, .3), fit: 250}) + k.T(43, 483, p.names[1], 43, k.W, {o: part(t, 2.2, .4), fit: 250})}; };
  },
});
