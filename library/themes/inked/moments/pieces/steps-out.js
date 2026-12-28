// The speaker steps out of the frame: the drawn cut-out grows past the edge of a panel with a picture behind. A full screen.
// Props: images (one: the place behind), title (one to three words), note. times: the title.
import {piece} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {images: [], title: 'Out of the box', note: 'and it worked'};

export const mount = piece(defaults, {beats: [.6], draw(k, {title, note: under}, t) {
  const {is, look, scene, R, A, W, K, C, Y, P, D, pane, slant, art, hero, slam, land, part, mix, opened, tag, heading, block, edged, T, caps, lines, g, thrown, quake, rays, blend, focus, big, outline} = k, q = land(part(t, .1, .5)), s = mix(.7, .98, q), p = is([[34, 210], [326, 180], [340, 566], [22, 540]], [[28, 190], [332, 190], [332, 560], [28, 560]], [[40, 200], [324, 188], [330, 556], [34, 548]], [[30, 226], [340, 170], [330, 540], [18, 586]]);
  return scene(t, {cy: 380, calm: look !== 'manga', f: is(P, C)}) + g({x: 6, y: 9}, k.F(p, K, {o: is(1, 1, .3, 1)})) + opened(part(t, 0, .35), pane(p, art(0, 14, 160, 332, 430, 1.04 + .05 * part(t, 0, 4)), 7)) + g(quake(t, .5, 4), hero(0, 34 + 90 * (1 - q), s, {edge: 6})) + heading(t, title, .6) + thrown(t, 1.1, tag(180, 452, under, 25, {f: is(Y, Y, Y, P)}));
}}, {shot: true});
