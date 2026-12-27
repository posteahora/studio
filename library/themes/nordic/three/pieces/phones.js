// Three phones land on a line and turn their screens to us: three reels, an app, a shop. Props: images (three upright screens or reels of the
// user's own), notes (two short lines). times: when the notes are said.
import {PI, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], notes: ['One video,', 'three versions']};

export const mount = solid(defaults, {
  beats: [.9],
  build(k, p, s) {
    s.floor(-2.8, .24); s.add(s.rod([-12, -2.76, 1], [12, -2.76, 1], .035));
    const all = [[-3.35, 5.6], [0, 7], [3.35, 5.6]].map(([x, h], i) => { const phone = s.phone(i, h); phone.position.y = h / 2; return s.add(s.put(s.group(phone), x, -2.76, i === 1 ? 1.4 : -.4)); });
    return (t, now) => {
      all.forEach((g, i) => { const a = [.2, 0, .4][i], q = soft(part(now, .1 + a, .9)); g.visible = q > 0; g.rotation.y = mix(PI * 1.02, [.34, -.12, -.34][i] * (1 - .5 * part(now, 1, 2)), q); s.size(g, soft(part(now, .05 + a, .4))); });
      s.camera.position.set(mix(-2.5, 2.5, part(now, 0, 3.2)), 1.6, 26.5); s.camera.lookAt(0, .3, 0); return {front: k.ups(24, 464, p.notes[0], k.K, t, .9) + k.ups(24, 486, p.notes[1], k.K, t, 1.05)};
    };
  },
});
