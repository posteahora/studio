// Houses of a drawn city grow to the size of each figure. A full screen.
// Props: title, items (three to five [name, value, words of the value]). times: each house.
import {land, part, range, solid} from '../../solid.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'What comes in', items: [['January', 4, '$400'], ['February', 7, '$700'], ['March', 14, '$1400']]};

export const mount = solid(defaults, {
  beats: [.4, 1, 1.6, 2.2, 2.8],
  build(k, p, s) {
    s.ground(-6.4); const list = p.items.slice(0, 5), n = list.length, most = Math.max(...list.map(o => Number(o[1]) || 0), 1), gap = 9 / n, w = gap * .74;
    const houses = list.map(([name, value, words], i) => {
      const h = 1.6 + 6.6 * value / most, f = i === n - 1 ? (k.black ? k.P : k.Y) : k.toys[(i + 1) % 4], ink = k.on(f), wall = s.face(w, h, (W, H) => k.R(0, 0, W, H, f) + range(Math.floor((H - 50) / 22)).flatMap(j => range(3).map(c => k.R(W * (.16 + c * .26), 46 + j * 22, W * .16, 12, k.hash(i * 9 + j * 3 + c) > .4 ? k.black ? (ink === k.K ? k.K : k.W) : k.blend(f, k.K, .55) : k.W))).join('') + k.T(W / 2, 32, words ?? value, 26, ink, {a: 'middle', fit: W - 8})), b = s.box(w, h, w, [wall, wall, f, f, wall, wall]); b.high = h; s.add(b); return b;
    });
    return t => {
      houses.forEach((b, i) => { const q = land(part(t, .4 + i * .6, .5)); b.visible = q > 0; b.scale.set(1, Math.max(.001, q), 1); b.position.set((i - (n - 1) / 2) * gap, -6.4 + b.high * q / 2, 0); b.rotation.y = -.22; });
      s.look([6.4, 3.4, 25], [0, -1.7, 0]); return {front: k.head(p.title, t) + list.map(([name], i) => { const [x, y] = s.at((i - (n - 1) / 2) * gap, -6.4, w * .8); return k.slam(t, .55 + i * .6, x, y + 22, k.tag(Math.max(54, Math.min(306, x)), y + 10, name, 19, {room: 320 / n, turn: 0})); }).join('')};
    };
  },
}, {exact: ['items']});
