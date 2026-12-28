// The shot comes apart into its layers: the room, the person, the words. For showing how an edit, a look or a scene is made.
// Props: words (a small line, a large one: they stand on the front layer), note (what the layers are). times: when it comes apart.
import {clamp, glide, part, solid} from '../../solid.js';

export const meta = {duration: 4, live: true, opens: true, person: true, says: true};
export const defaults = {words: ['Fewer things,', 'more space'], note: 'Room, person, words'};

export const mount = solid(defaults, {
  beats: [.4],
  build(k, p, s) {
    const w = 10.8, h = 19.2, room = s.live(w, h), all = s.group(s.sheet(w, h, room, {transparent: false})), frames = [0, 1].map(() => s.group(...[[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]].map(([a, b, c, d]) => s.rod([a * w / 2, b * h / 2, 0], [c * w / 2, d * h / 2, 0], .04, k.K))));
    const person = s.sheet(w, h, s.cut(w, h)), words = s.sheet(w, h, s.face(w, h, W => k.R(24, 422, W - 24, 1.5, k.W) + k.S(24, 414, p.words[0], k.W) + k.T(24, 466, p.words[1], 54, k.W))), dusk = s.sheet(w, h, k.night, {opacity: 0, alphaTest: 0}); all.add(person, words, dusk, ...frames); s.add(all); s.wall(-9, .14); person.renderOrder = 1; dusk.renderOrder = 2; words.renderOrder = 3;
    return (t, now) => {
      const q = glide(part(t, .4, 1)) - glide(part(now, Math.max(2.6, (Number(p.life) || 4) - .8), .65)); room.blur(18 * q); person.position.z = .02 + 4.5 * q; words.position.z = .06 + 9 * q; dusk.position.z = words.position.z - .02; dusk.material.opacity = .42 * q; dusk.visible = words.visible = q > .02; frames[0].position.z = person.position.z; frames[1].position.z = words.position.z; for (const f of frames) f.visible = q > .02;
      all.scale.setScalar(1 - .52 * q); all.rotation.set(.1 * q, -.72 * q, 0); all.position.set(1.5 * q, .9 * q, -1.5 * q); return {front: k.S(24, 490, p.note, k.K, 'start', clamp(q * 2 - 1))};
    };
  },
}, {shot: true});
