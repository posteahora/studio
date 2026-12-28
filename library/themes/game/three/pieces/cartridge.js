// A cartridge with the user's picture on its label drops into the console, and what is on it starts. Props: images (one or two of the user's own: the label, and what plays), title.
// times: when it goes in, when the title is said.
import {glide, land, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], title: 'A new chapter'};

export const mount = solid(defaults, {
  beats: [.7, 1.7],
  build(k, p, s) {
    const [shell, trim] = k.toys; s.ground(-6.4);
    const body = s.put(s.box(9, 2, 6, [shell, shell, shell, shell, s.face(9, 2, (W, H) => k.R(0, 0, W, H, shell) + k.R(0, H - 15, W, 15, k.shaded(shell)) + k.O(42, 28, 11, k.N) + k.O(42, 28, 7, trim) + k.O(74, 28, 11, k.N) + k.O(74, 28, 7, k.W) + k.R(W - 120, 20, 92, 7, k.N) + k.R(W - 120, 34, 92, 7, k.N)), shell]), 0, -5.3, 0), slot = s.put(s.box(5.8, .5, 1.6, k.N, {edge: 0}), 0, -4.2, 0);
    const label = s.face(5, 5.6, (W, H) => k.R(0, 0, W, H, k.N3) + k.R(12, 0, W - 24, 9, k.Q) + k.R(12, 14, W - 24, 9, k.Q) + k.R(14, 32, W - 28, H - 72, k.W) + k.photo(0, 19, 37, W - 38, H - 82) + k.F([[W / 2 - 13, H - 30], [W / 2 + 13, H - 30], [W / 2, H - 14]], k.Q), true), cart = s.box(5, 5.6, .9, [k.N3, k.N3, k.N3, k.N3, s.glow(label), k.N3]);
    const tv = s.framed(1 % k.count, 6.4, 4.9, {d: .8, rim: .42, colour: k.N3}); s.add(body, slot, cart, tv);
    return (t, now) => {
      const down = part(t, .7, .32), on = land(part(t, 1.12, .5)), hit = part(t, 1, .2), jolt = hit > 0 && hit < 1 ? Math.sin(hit * 9) * .16 * (1 - hit) : 0;
      cart.position.set(0, down < 1 ? mix(.9, -3.9, down * down) + (down ? 0 : Math.sin(now * 3) * .12) : -3.9, 0); cart.rotation.y = mix(.9, 0, glide(part(t, .1, .6))); body.position.y = -5.3 - jolt;
      tv.visible = on > 0; tv.scale.set(Math.max(.01, on), Math.max(.01, on), 1); tv.position.set(0, 1.05 + Math.sin(now * 1.6) * .08, -1.4); tv.rotation.y = Math.sin(now * .9) * .1;
      s.look([mix(4, 0, soft(part(t, 0, 1.2))), 2.6, 27], [0, -.4, 0]); return {front: k.title(p.title, t, 1.7) + k.flash(t, 1.12, .55)};
    };
  },
});
