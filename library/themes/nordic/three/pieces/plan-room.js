// The lines of a room are drawn, its walls slide in, and its size stands on the floor. For flats, offices, repairs. The room is a sketch: say so if
// it could be taken for the real one. Props: images (two of the user's own: the far wall, a picture on the side wall), size ("57 m²"). times: when the size is said.
import {PI, glide, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], size: '57 m²'};

export const mount = solid(defaults, {
  beats: [1.95],
  build(k, p, s) {
    const X = 5, Y = 6.2, A = 3, B = -9, ends = [[[-X, -Y, B], [X, -Y, B]], [[-X, Y, B], [X, Y, B]], [[-X, -Y, B], [-X, Y, B]], [[X, -Y, B], [X, Y, B]], [[-X, -Y, B], [-X, -Y, A]], [[X, -Y, B], [X, -Y, A]], [[-X, Y, B], [-X, Y, A]], [[X, Y, B], [X, Y, A]]], lines = ends.map(([a, b]) => s.add(s.rod(a, b, .045)));
    const planks = s.face(9.9, 12, (W, H) => k.R(0, 0, W, H, k.A) + k.range(9).map(i => k.R(i * W / 9, 0, .7, H, k.K, .3)).join('') + k.range(20).map(i => k.R(i % 9 * W / 9, i * 71 % H, W / 9, .7, k.K, .3)).join(''));
    const back = s.add(s.board(9.9, 12.3, .1, s.photo(0, 9.9, 12.3))), floor = s.add(s.board(9.9, 12, .1, planks)), left = s.add(s.board(12, 12.3, .1, k.white)), right = s.add(s.board(12, 12.3, .1, k.side)), picture = s.add(s.board(3.4, 4.6, .14, s.photo(1, 3.4, 4.6))), word = s.add(s.letters(p.size, 2.3, .3, 7.4));
    floor.rotation.x = -PI / 2; left.rotation.y = picture.rotation.y = PI / 2; right.rotation.y = -PI / 2;
    return (t, now) => {
      lines.forEach((line, i) => { const q = glide(part(now, .05 + i * .08, .6)), [a, b] = ends[i]; line.to(a, a.map((v, j) => mix(v, b[j], q))); });
      const [a, b, c] = [.95, 1.15, 1.35].map(at => glide(part(now, at, .7))), d = soft(part(now, 1.9, .5)), e = soft(part(t, 1.95, .6));
      back.visible = a > 0; s.put(back, 0, (a - 1) * 20, B - .1); floor.visible = b > 0; s.put(floor, 0, -Y - .1, -3 + (1 - b) * 18); left.visible = right.visible = c > 0; s.put(left, -X - .1, (1 - c) * 20, -3); s.put(right, X + .1, (1 - c) * 20, -3);
      picture.visible = d > 0; s.put(picture, .05 - X, 1.2, -3.2); picture.scale.set(d || .001, d || .001, 1); word.visible = e > 0; s.put(word, -.6, .2 - Y, -.5); word.rotation.x = (e - 1) * 1.5; s.camera.position.set(mix(4.5, -2.6, glide(part(now, 0, 3.2))), mix(3, .6, part(now, 0, 3)), 23); s.camera.lookAt(0, -.4, -3);
    };
  },
});
