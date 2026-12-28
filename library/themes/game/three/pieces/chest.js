// A chest opens and the thing rises out of it in its own light. Props: images (one of the user's own), title (what it is), note (its price or its use).
// times: when it opens, when the note is said.
import {PI, glide, land, mix, part, range, soft, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], title: 'Your first client', note: 'In 7 days'};

export const mount = solid(defaults, {
  beats: [.5, 1.8],
  build(k, p, s) {
    const wood = k.B, band = k.Y; s.ground(-6.2);
    const side = s.face(6.4, 2.8, (W, H) => k.R(0, 0, W, H, wood) + range(3).map(i => k.R(0, i * H / 3, W, 3, k.B2)).join('') + k.R(18, 0, 16, H, band) + k.R(W - 34, 0, 16, H, band) + k.R(W / 2 - 17, 0, 34, 40, k.N) + k.R(W / 2 - 12, 0, 24, 34, band) + k.R(W / 2 - 4, 12, 8, 13, k.N)), base = s.put(s.box(6.4, 2.8, 4, [wood, wood, k.N, wood, side, wood]), 0, -4.7, 0);
    const lid = s.group(s.put(s.box(6.4, 1.3, 4, [wood, wood, wood, k.B2, s.face(6.4, 1.3, (W, H) => k.R(0, 0, W, H, k.B3) + k.R(18, 0, 16, H, band) + k.R(W - 34, 0, 16, H, band)), wood]), 0, .65, 2)); s.put(lid, 0, -3.2, -2);
    const thing = s.framed(0, 4.1, 4.1, {colour: k.W, rim: .28}), coins = range(9).map(() => s.coin(.46, .2)); s.add(base, lid, thing, ...coins);
    return (t, now) => {
      const q = land(part(t, .5, .5)), up = soft(part(t, .78, .8)); lid.rotation.x = -1.95 * q; base.rotation.z = lid.rotation.z = t < .5 ? Math.sin(t * 46) * .02 * part(t, .1, .1) : 0;
      thing.visible = up > 0; thing.position.set(0, mix(-5, .75, up) + Math.sin(now * 2.2) * .12, mix(-.4, 1.2, up)); thing.rotation.y = mix(-2.6, -.12, glide(part(t, .78, 1.1))) + Math.sin(now * 1.3) * .08; thing.scale.setScalar(mix(.4, 1, up));
      coins.forEach((c, i) => { const f = part(t, .7 + i * .035, 1.1); c.visible = f > 0 && f < 1; c.position.set((i - 4) * 1.15 * f, -3 + 15 * f - 17 * f * f, 1.6); c.rotation.set(PI / 2, 0, now * 9 + i); });
      s.look([0, 2.6, 26], [0, -.1, 0]); return {front: k.title(p.title, t, 1.2) + k.tag(p.note, 180, 470, t, 1.8)};
    };
  },
});
