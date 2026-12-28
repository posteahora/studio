// Three steps rise one after another, a number standing on each. Props: names (three, one word each). times: when each is said.
import {glide, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {names: ['Measure', 'Mark', 'Hang']};

export const mount = solid(defaults, {
  beats: [.1, .7, 1.3],
  build(k, p, s) {
    s.floor(-6.4, .2);
    const steps = p.names.map((name, i) => {
      const h = 1.6 + i * 2.7, side = s.face(3, h, (W, H) => k.R(0, 0, W, H, k.white) + k.R(0, 0, W, 1.7, k.K) + k.T(8, 25, name, 21, k.K, {fit: W - 16})), body = s.block(3, h, 3, [k.white, k.white, k.white, k.white, side, k.white]), word = s.letters(String(i + 1), 3.6, .35);
      s.add(s.put(s.group(body, word), -3.05 + i * 3.05, -6.4, -i * 1.1)); return {body, word, h};
    });
    return (t, now) => {
      steps.forEach(({body, word, h}, i) => { const q = glide(part(t, .1 + i * .6, .7)), up = soft(part(t, .5 + i * .6, .5)); body.scale.y = Math.max(.001, q); body.position.y = h / 2 * q; word.visible = up > 0; word.position.y = h * q + .02; word.rotation.x = (up - 1) * 1.55; });
      const q = glide(part(now, 0, 3)); s.camera.position.set(mix(-9, 3, q), mix(1, 6, q), 26); s.camera.lookAt(0, mix(-3.5, -1.1, q), 0);
    };
  },
});
