// How much of a whole is taken, as a glass that fills. A full screen.
// Props: value (per cent), label, note. times: the figure.
import {piece} from '../../kit.js';

export const meta = {duration: 4, live: true, opens: true, says: true};
export const defaults = {value: 82, label: 'of the places are taken', note: 'the rest close on Friday'};

export const mount = piece(defaults, {beats: [.3], draw(k, {value, label, note: under}, t) {
  const {is, scene, path, F, line, poly, R, dots, O, tag, shout, slam, g, K, W, Y, C, P, blend, soft, part, range, outline, black, hatch, hash, thrown} = k, q = value / 100 * soft(part(t, .3, 1.2)), glass = [[92, 128], [268, 128], [250, 372], [110, 372]], y = 372 - 236 * q, f = is(P, Y, P, P), wave = range(19).map(i => [80 + i * 200 / 18, y + Math.sin(i * .9 + t * 4) * 4]);
  return scene(t, {cy: 260, f: is(C, C)}) + thrown(t, .05, g({x: 7, y: 9}, F(glass, K, {o: is(1, 1, .3, 1)})) + F(glass, is(W, blend(C, W, .8), W, W)) + (black ? poly(glass, hatch(80, 120, 200, 260, K, 10, 1.2, .5)) : '') + poly(glass, F([...wave, [290, 380], [70, 380]], f) + dots(blend(f, K, .16), y, 380 - y, 0, 6) + range(9).map(i => { const h = (t * .35 + hash(i)) % 1; return O(118 + hash(i + 4) * 124, 372 - h * (372 - y), 3 + hash(i + 8) * 5, W, {stroke: K, sw: 2.4, o: h > .92 ? 0 : 1}); }).join('') + line(wave, K, 5)) + outline(glass, 7) + line([[84, 128], [276, 128]], K, 14, 1, {cap: 'round'}) + line([[88, 128], [272, 128]], W, 5, 1, {cap: 'round'}) + line([[112, 156], [122, 320]], W, 7, 1, {cap: 'round', o: .85}), {dx: 0, dy: 460}) + slam(t, .5, 180, 262, g({x: 180, y: 262, turn: is(-6, 0, -3, -6)}, shout(0, 28, `${Math.round(q * 100)}%`, 84, is(Y, W, W, W), {a: 'middle', fit: 220, side: is(P, P, P, P)}))) + slam(t, .9, 180, 410, tag(180, 390, label, 25, {f: is(K, K, K, K)})) + slam(t, 1.4, 180, 464, tag(180, 444, under, 20));
}});
