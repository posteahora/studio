// A thick phone turns to the viewer with the user's picture or reel on it, and signs jump out of it. A full screen.
// Props: images (one), title, note, signs (up to three). times: the signs.
import {land, mix, part, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], title: 'It is in your phone', note: 'link in profile', signs: ['heart', 'chat', 'save']};

export const mount = solid(defaults, {
  beats: [1.1],
  build(k, p, s) {
    const w = 4.9, h = 9.2, phone = s.add(s.box(w, h, .8, [k.K, k.K, k.K, k.K, s.printed(w, h, (W, H) => k.R(0, 0, W, H, k.K) + k.clip(8, 8, W - 16, H - 16, k.R(0, 0, W, H, k.W) + k.art(0, 8, 8, W - 16, H - 16, 1, k.black ? undefined : 'colour'), 16) + k.R(W / 2 - 22, 15, 44, 9, k.K, 5)), k.black ? k.P : k.Y])), signs = p.signs.slice(0, 3).map((name, i) => { const f = k.black ? [k.P, k.W, k.P][i] : [k.P, k.Y, k.W][i]; return s.add(s.box(1.9, 1.9, .5, [f, f, f, f, s.printed(1.9, 1.9, (W, H) => k.R(0, 0, W, H, f) + k.sign(name, W / 2, H / 2, 38, k.on(f), 6)), f])); }), at = [[-3.6, 2.6], [3.7, .6], [-3.5, -2.2]];
    return (t, now) => {
      const q = land(part(t, .05, .6)); phone.position.set(0, mix(-16, -1.1, q), 0); phone.rotation.set(-.06, mix(-3, -.32, q) + Math.sin(now * .9) * .12, .05); signs.forEach((m, i) => { const e = land(part(t, 1.1 + i * .16, .35)); m.visible = e > 0; m.scale.setScalar(Math.max(.01, e)); m.position.set(at[i][0] * mix(.2, 1, e), at[i][1] - 1 + Math.sin(now * 2 + i * 2) * .15, 2); m.rotation.set(0, Math.sin(now * 1.4 + i) * .3, i % 2 ? .14 : -.12); });
      s.look([0, 1, 27], [0, -.4, 0]); return {front: k.head(p.title, t) + k.slam(t, 1.7, 180, 474, k.tag(180, 452, p.note, 25, {f: k.is(k.Y, k.Y, k.Y, k.P)}))};
    };
  },
}, {exact: ['signs']});
