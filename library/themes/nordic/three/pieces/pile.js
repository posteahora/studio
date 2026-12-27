// A pile of prints is leafed through, one after another, down to the last. Props: images (four to six of the user's own), note.
import {PI, glide, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], note: 'choose yours'};

export const mount = solid(defaults, {
  build(k, p, s) {
    s.wall(-1.4, .24); const n = Math.min(6, Math.max(3, k.count)), all = k.range(n).map(i => s.add(s.board(5.2, 7, .1, s.face(5.2, 7, (W, H) => k.R(0, 0, W, H, '#FFFFFF') + k.ph(i, 12, 12, W - 24, H - 24)), '#FFFFFF')));
    return (t, now) => {
      all.forEach((m, i) => { const j = n - 1 - i, d = j % 2 ? -1 : 1, e = soft(part(now, .05 + j * .06, .5)), q = i ? glide(part(now, .95 + j * .38, .6)) : 0, high = Math.sin(q * PI); m.position.set((i % 2 ? 1 : -1) * .12 + d * 9.5 * q * q, mix(-13, 1, e) + q * 1.5, i * .16 + high * 4); m.rotation.set(0, -d * .5 * high, (i * 37 % 7 - 3) * .018 - d * .3 * q); m.visible = q < 1; });
      s.camera.position.set(-2, 1.4, 25); s.camera.lookAt(0, .4, 0); return {front: k.ups(24, 482, p.note, k.K, t, .5)};
    };
  },
});
