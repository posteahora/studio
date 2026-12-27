// The speaker steps out of their own window towards us, and the name is said under it. For introductions.
// Props: small (a word before the name), name. times: when the name is said.
import {glide, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4, live: true, opens: true, person: true, says: true};
export const defaults = {small: 'With', name: 'Clara'};

export const mount = solid(defaults, {
  beats: [1.25],
  build(k, p, s) {
    s.wall(-2.4, .2); const w = 6.6, h = 7.8, high = w * 16 / 9, low = (high - h) / h, window = s.board(w, h, .16, s.live(w, h, low)), person = s.sheet(w, high, s.cut(w, high)), all = s.add(s.group(window, person)); window.material[4] = new s.T.MeshBasicMaterial({map: window.material[4].map});
    return (t, now) => { const e = soft(part(now, 0, .7)), q = glide(part(now, .6, .9)); person.position.set(0, high / 2 - h / 2, .1 + 1.5 * q); s.put(all, mix(0, 1.5, q), mix(-14, 2.1, e), 0); all.rotation.y = -.42 * q + .05 * Math.sin(now * 1.6) * q; return {front: k.ups(24, 447, p.small, k.K, t, 1.1) + k.up(24, 491, p.name, 50, k.K, t, 1.25)}; };
  },
}, {shot: true});
