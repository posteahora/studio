// A comic book comes in, opens, and the user's pictures are its pages. A full screen.
// Props: images (three: the cover and two pages), title (on the cover), note. times: the book opens.
import {PI, glide, land, mix, part, range, solid} from '../../solid.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {images: [], title: 'My first shop', note: 'and what came of it'};

export const mount = solid(defaults, {
  beats: [1.3],
  build(k, p, s) {
    const w = 5, h = 7.2, d = .16, [a, b] = k.toys, M = 9, leaf = (front, back) => { const g = s.group(s.put(s.box(w, h, d, [k.W, k.W, k.W, k.W, front, back]), w / 2, 0)); return g; };
    const cover = leaf(s.drawnOn(0, w, h, (W, H) => k.R(0, 0, W, 54, a) + k.line([[0, 54], [W, 54]], k.K, 4) + k.T(W / 2, 27 + k.mid(29), k.caps(p.title), 29, k.on(a), {a: 'middle', fit: W - 16}) + k.badge(W - 28, H - 30, 20, 1, k.Y)), s.drawnOn(1, w, h, undefined, {m: M})), rest = s.group(...range(5).map(i => s.put(s.box(w, h, .1, [k.W, k.W, k.W, k.W, i ? k.W : s.drawnOn(2, w, h, undefined, {m: M}), b]), w / 2, 0, -.14 - i * .13))), book = s.group(rest, cover); s.add(book);
    return (t, now) => {
      const come = land(part(t, .05, .6)), q = glide(part(t, 1.3, .7)); book.position.set(mix(-w / 2, 0, q) + .2, mix(-16, -.9, come), 0); book.rotation.set(-.24, mix(.5, 0, q) + Math.sin(now * .9) * .04, mix(-.14, 0, q)); book.scale.setScalar(mix(1.12, .98, q)); cover.rotation.y = -PI * .97 * q; cover.position.z = .02 + .5 * Math.sin(q * PI);
      s.look([0, 2.5, 26.5], [0, -.6, 0]); return {front: k.slam(t, 1.9, 180, 450, k.tag(180, 428, p.note, 26, {f: k.is(k.Y, k.Y, k.Y, k.P)}))};
    };
  },
});
