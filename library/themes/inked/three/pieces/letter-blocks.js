// A short word falls letter by letter, each on a thick block. A full screen.
// Props: word (three to eight letters), note. times: the word, the note.
import {PI, mix, part, solid} from '../../solid.js';

export const meta = {duration: 3.4, opens: true, says: true};
export const defaults = {word: 'Today', note: 'not on Monday'};

export const mount = solid(defaults, {
  beats: [.1, 1.4],
  build(k, p, s) {
    s.ground(-4.2); const letters = [...String(p.word).slice(0, 9)], n = letters.length, two = n > 5, row = two ? Math.ceil(n / 2) : n, u = Math.min(2.7, 8.8 / row), blocks = letters.map((c, i) => { const f = k.black && k.toys[i % 4] === k.K ? k.P : k.toys[i % 3], face = s.face(u, u, (W, H) => k.R(0, 0, W, H, f) + k.outline(k.box(5, 5, W - 10, H - 10), 2.4) + k.T(W / 2, H / 2 + k.mid(H * .72), k.caps(c).toLocaleUpperCase(), H * .72, k.on(f), {a: 'middle', fit: W * .8})), b = s.add(s.box(u * .94, u * .94, u * .94, [f, f, f, f, face, f])); const r = Math.floor(i / row), m = Math.min(row, n - r * row); b.spot = [(i % row - (m - 1) / 2) * u, -4.2 + u * .47 + (two && !r ? u * .95 : 0)]; return b; });
    return (t, now) => {
      blocks.forEach((b, i) => { const order = two ? (i + n - row) % n : i, q = part(t, .1 + order * .11, .42), fall = q < .7 ? (q / .7) ** 2 : 1 - Math.sin((q - .7) / .3 * PI) * .05; b.visible = q > 0; b.position.set(b.spot[0], mix(15, b.spot[1], fall), 0); b.rotation.set(0, (i % 2 ? -.14 : .12) + (1 - Math.min(1, q)) * 1.6, 0); });
      s.look([Math.sin(now * .5) * 1.6 - 2, 2.4, 24], [0, -1.6, 0]); return {front: k.slam(t, 1.4, 180, 180, k.tag(180, 158, p.note, 30, {face: k.big, f: k.is(k.W, k.W, k.W, k.K)}))};
    };
  },
});
