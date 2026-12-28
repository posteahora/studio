// A little world of blocks with the user's places standing on it as signs; the camera goes from one to the next. Props: places (two to four names), images (as many of the user's own), title.
// times: when each place is said.
import {PI, clamp, glide, land, mix, part, range, solid} from '../../solid.js';

export const meta = {duration: 4.6, opens: true, says: true};
export const defaults = {images: [], title: 'Three stops', places: ['Market', 'Kitchen', 'Table']};
const BEATS = [.5, 1.5, 2.5, 3.4], AT = [[-5.2, 2.4], [0, -2.2], [5.2, 2], [9.8, -1.6]];

export const mount = solid(defaults, {
  beats: BEATS,
  build(k, p, s) {
    const n = Math.min(4, Math.max(1, p.places.length)), end = AT[n - 1][0], grass = k.look === 'arcade' ? k.S2 : k.look === 'world' ? k.N3 : k.G, soil = k.look === 'arcade' ? k.N3 : k.look === 'world' ? k.N2 : k.B, long = end + 15;
    s.ground(-5, k.look === 'platformer' || k.look === 'quest' ? k.S2 : k.floor, k.look === 'platformer' || k.look === 'quest' ? k.S : k.grid);
    s.add(s.put(s.box(long, 1.1, 11.6, grass), (end - 5) / 2, -2.55, 0), s.put(s.box(long - .6, 1.7, 11, soil), (end - 5) / 2, -4, 0));
    const signs = AT.slice(0, n).map(([x, z], i) => { const g = s.group(s.put(s.box(.34, 2.6, .34, k.B2), 0, 1.2, -.1), s.put(s.framed(i % Math.max(1, k.count), 3, 3, {d: .4, rim: .24, colour: i % 2 ? k.H : k.Y}), 0, 3.6, 0)); s.add(s.put(g, x, -2, z)); return g; });
    const steps = range(n - 1).flatMap(i => range(6).map(j => { const q = (j + 1) / 7, [a, b] = [AT[i], AT[i + 1]], m = s.box(.5, .16, .5, k.W, {edge: .07}); s.add(s.put(m, mix(a[0], b[0], q), -1.92, mix(a[1], b[1], q) + .9)); m.when = [i, q]; return m; }));
    range(7).forEach(i => { const x = -8.4 + i * long / 7.4, z = i % 2 ? -4.4 : 4.2, h = 1.1 + (i % 3) * .5; if (i % 2 === 0 && i > 0) return; s.add(s.put(s.box(.5, 1, .5, k.B2), x, -1.5, z), s.put(s.box(1.5, h, 1.5, k.G2), x, -1 + h / 2, z)); });
    return (t, now) => {
      let go = 0; BEATS.slice(1, n).forEach(b => { go += glide(part(t, b - .5, .7)); }); const i = Math.floor(Math.min(go, n - 1 - 1e-6)), f = go - i, a = AT[Math.max(0, i)], b = AT[Math.min(n - 1, i + 1)], x = mix(a[0], b[0], f);
      signs.forEach((g, j) => { const q = land(part(t, BEATS[j] - .3, .45)); g.scale.set(1, Math.max(.001, q), 1); g.visible = q > 0; g.rotation.y = -.1 + Math.sin(now * 1.4 + j) * .05; }); steps.forEach(m => { m.visible = go > m.when[0] + m.when[1] * .92 - .02; });
      s.look([x + 1.8, 8.4, 19], [x, .5, 0]); const here = Math.round(go); return {front: k.title(p.title, t, .1, {by: k.size * .9}) + k.tag(p.places[here], 180, 462, t, BEATS[here], {by: k.size * .8})};
    };
  },
});
