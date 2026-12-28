// One large word stands behind the drawn speaker, letter by letter. A full screen.
// Props: word (one short word), note. times: the word.
import {piece} from '../../kit.js';

export const meta = {duration: 3.2, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {word: 'Profit', note: 'starts with the price'};

export const mount = piece(defaults, {beats: [.15], draw(k, {word, note: under}, t) {
  const {is, look, rays, R, A, C, W, K, Y, P, D, blend, dots, focus, hero, block, edged, T, caps, slam, g, headTop, tag, thrown, sized, wide, big, pane, box, quake, live, person} = k, s = caps(word), z = Math.min(128, sized(s, 128, 300) * 1.0), y = headTop + is(-16, 16, 16, 16), letters = [...s]; let x = 180 - wide(s, z) / 2;
  const ground = is(() => rays(180, 320, C, blend(C, W, .24), t) + dots(D, 380, 270, 0, 7), () => R(0, 0, 360, 640, A) + pane(box(13, 13, 334, 614), R(0, 0, 360, 640, D) + rays(180, 320, D, blend(D, C, .3), t) + dots(blend(D, C, .6), 13, 260, 5.6, 0)), () => live() + dots(C, 0, 250, 6.4, 0), () => R(0, 0, 360, 640, W) + focus(180, 320, 190, 250, 80, K, t, .018))();
  return ground + g(quake(t, .3 + letters.length * .07), letters.map((c, i) => { const w = wide(c, z), at = x + (i - (letters.length - 1) / 2) * is(6, 2, 2, 0); x += w; return slam(t, .15 + i * .07, at + w / 2, y, is(() => block(at, y + (i % 2 ? 6 : -4), c, z, Y, {side: P, fit: 400}), () => edged(at, y, c, z, Y, {fit: 400, e: 9}), () => edged(at, y + (i % 2 ? 5 : -5), c, z, Y, {fit: 400, e: 9}), () => T(at, y - i * 3, c, z, i % 2 ? K : P, {fit: 400}))()); }).join('')) + (look === 'half' ? person() : hero(0, look === 'novel' ? 0 : 10, 1, {edge: 5})) + thrown(t, .8, tag(180, 440, under, 26, {f: is(K, A, W, K)}));
}}, {shot: true});
