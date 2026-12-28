// A short word falls together out of cubes and the camera goes round it. Props: word (one, up to seven letters), note (the rest of the thought).
// times: when the word is said, when the note is.
import {glide, hash, land, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 3.6, opens: true, says: true};
export const defaults = {word: 'Today', note: 'Not on Monday'};

export const mount = solid(defaults, {
  beats: [.15, 1.6],
  build(k, p, s) {
    const word = String(p.word).trim().slice(0, 9), u = Math.min(.34, 6.4 / Math.max(1, s.cubesWide(word))), g = s.cubes(word, u, k.Y), n = g.children.length; s.ground(-1.6); s.add(s.put(g, 0, -1.5, 0));
    const [stem, crown] = k.look === 'arcade' || k.look === 'world' ? [k.N3, k.Q] : [k.B2, k.G2]; [[-6.4, -5, 2.2], [6.2, -7, 3], [-3.2, -13, 3.6], [3.4, -16, 2.6], [-10, -16, 3], [10.5, -14, 2.2]].forEach(([x, z, h]) => s.add(s.put(s.box(.6, 1.2, .6, stem), x, -1, z), s.put(s.box(1.9, h, 1.9, crown), x, -.4 + h / 2, z)));
    return (t, now) => {
      g.children.forEach((c, i) => { const q = part(t, .15 + (c.home.x / g.wide + .5) * .7 + hash(i) * .12, .42), y = q < .7 ? 1 - (q / .7) ** 2 : Math.abs(Math.sin((q - .7) / .3 * Math.PI)) * .05; c.visible = q > 0; c.position.set(c.home.x, c.home.y + 13 * y, c.home.z); });
      const a = mix(.42, -.2, glide(part(now, .1, 3.2))); s.look([Math.sin(a) * 21, 2.7, Math.cos(a) * 21], [0, .9, 0]); return {front: k.tag(p.note, 180, 470, t, 1.6, {by: k.size * .7})};
    };
  },
});
