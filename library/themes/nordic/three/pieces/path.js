// A line on the ground leads from stage to stage, and each stands up with its picture and its name. For how an order, a job or a course goes.
// Props: images (four of the user's own, one a stage), names (four, one word each).
import {clamp, glide, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], names: ['Idea', 'Plan', 'Work', 'Ready']};

export const mount = solid(defaults, {
  build(k, p, s) {
    const line = s.add(s.tube([[-1.6, -3, 5], [-1.2, -3, 0], [1.7, -3, -6], [1.5, -3, -12], [-1.8, -3, -18], [-1.5, -3, -25], [1.4, -3, -31], [1.2, -3, -44]], .05, k.K, 300)); s.floor(-3.08, .2);
    const stops = [.17, .42, .66, .9].map((u, i) => { const a = line.curve.getPoint(u), card = s.board(3.4, 4.5, .14, s.photo(i, 3.4, 4.5)), word = s.letters(p.names[i], 1.15, .18, 4.2), g = s.group(card, word); card.position.y = 2.25; word.position.y = 4.75; s.put(g, a.x > 0 ? -1.3 : 1.3, -3.05, a.z); s.add(g); return {g, z: a.z}; });
    return (_, now) => {
      const q = part(now, .05, 2.9), z = mix(18, -20, glide(q) * .35 + q * .65); let u = 0; while (u < 1 && line.curve.getPoint(u).z > z - 24) u += .01; line.grow(clamp(u)); s.camera.position.set(0, 1.6, z); s.camera.lookAt(0, -.2, z - 16);
      for (const {g, z: at} of stops) { const far = z - at, up = soft(clamp((25 - far) / 5)), gone = glide(clamp((11.5 - far) / 3)); g.visible = up > .01 && gone < 1; g.rotation.x = -(1 - up) * 1.55; g.position.y = -3.05 - gone * 9; }
    };
  },
});
