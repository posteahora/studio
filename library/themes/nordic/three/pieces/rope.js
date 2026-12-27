// Work hung on a line: the camera walks along the pictures while they sway. Props: images (four to seven of the user's own), title (small), big
// (two words, large). times: when `big` is said.
import {PI, clamp, glide, mix, part, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], title: 'Done this month', big: 'Seven jobs'};

export const mount = solid(defaults, {
  beats: [.7],
  build(k, p, s) {
    const line = s.add(s.tube(k.range(13).map(i => [-15 + i * 2.5, 4.9 + .018 * (i - 6) ** 2, 0]), .03)); s.wall(-2.2, .2);
    const cards = k.range(7).map(i => { const x = -10.5 + i * 3.7, h = i % 2 ? 4.6 : 5.4, card = s.board(3, h, .07, s.photo(i, 3, h)); card.position.y = -h / 2 - .9; const g = s.group(card, s.rod([-1.2, -.9, 0], [-1.2, 0, 0], .018), s.rod([1.2, -.9, 0], [1.2, 0, 0], .018)); g.position.set(x, line.curve.getPoint(clamp((x + 15) / 30)).y, 0); return s.add(g); });
    return (t, now) => {
      const q = glide(part(now, .1, 2.6)), v = Math.sin(q * PI); s.camera.position.x = mix(-6.6, 5.2, q); s.camera.rotation.y = .16 * Math.cos(q * PI);
      cards.forEach((card, i) => card.rotation.set(-.05 * Math.sin(now * 2.6 + i * 2), 0, .1 * v * Math.sin(now * 4 + i) + .02 * Math.sin(now * 2.2 + i)));
      return {front: k.ups(24, 437, p.title, k.K, t, .5) + k.up(24, 482, p.big, 44, k.K, t, .7)};
    };
  },
});
