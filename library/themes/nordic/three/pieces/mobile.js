// A mobile of pictures that turns slowly: several ideas in one balance. Props: images (four of the user's own), notes (two short lines).
// times: when the notes are said.
import {mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], notes: ['Four ideas,', 'one balance']};

export const mount = solid(defaults, {
  beats: [.8],
  build(k, p, s) {
    s.wall(-5, .1);
    const arm = (long, from) => s.group(s.rod([-long * from, 0, 0], [long * (1 - from), 0, 0], .04)), hang = (to, x, long, thing) => { thing.position.y = -long; const g = s.group(s.rod([0, 0, 0], [0, -long, 0], .016), thing); g.position.x = x; to.add(g); return g; };
    const card = (i, w, h) => { const m = s.board(w, h, .08, s.photo(i, w, h), k.edge, s.photo(i, w, h)); m.position.y = -h / 2; return s.group(m); };
    const [a, b, c] = [arm(8, .55), arm(5, .5), arm(4.4, .45)], all = s.add(s.group(s.rod([0, 0, 0], [0, 9, 0], .016), a)); all.scale.setScalar(.84); all.position.x = -1.15;
    const h1 = hang(a, -4.4, .8, card(0, 2.7, 3.5)), h2 = hang(a, 3.6, 1.5, b), h3 = hang(b, 2.4, .8, card(1, 2.2, 2.8)), h4 = hang(b, -2.5, 1.6, c), h5 = hang(c, 2.3, .7, card(2, 1.9, 2.5)), h6 = hang(c, -1.9, 1.5, card(3, 2.5, 3.1));
    return (t, now) => {
      const q = soft(part(now, 0, .9)); all.position.y = mix(17, 7.3, q); all.rotation.z = .02 * Math.sin(now * 2) * (2 - q);
      a.rotation.y = .55 - now * .34; h2.rotation.y = -.4 + now * .5; h4.rotation.y = .5 - now * .55; h1.rotation.y = -.35 + now * .2; h3.rotation.y = .3 - now * .25; h5.rotation.y = .2 + now * .12; h6.rotation.y = -.25 + now * .2;
      return {front: k.ups(24, 464, p.notes[0], k.K, t, .8) + k.ups(24, 486, p.notes[1], k.K, t, .95)};
    };
  },
});
