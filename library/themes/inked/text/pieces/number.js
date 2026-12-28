// One figure as large as the frame, with what it counts. A full screen.
// Props: value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, piece} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {value: '+38', label: 'clients', note: 'in 30 days'};
const rising = (k, value, t, a = .3, d = .8) => countUp(value, k.soft(k.part(t, a, d)));

export const mount = piece(defaults, {
  cover: {beats: [.3], draw(k, {value, label, note}, t) {
    const {rays, C, D, W, Y, K, dots, block, slam, quake, g, caps, blend, tag, burst, sparks, thrown} = k;
    return g(quake(t, .5, 8), rays(180, 290, C, blend(C, W, .24), t) + dots(D, 330, 320, 0, 5.8, {q: k.part(t, 0, .7), p: 15}) + sparks(t, .5, 180, 270, 150, 13, W)
      + slam(t, .3, 180, 280, g({x: 180, y: 280, turn: -7}, block(0, 58, rising(k, value, t), 176, Y, {a: 'middle', fit: 296, n: 17})))
      + thrown(t, .75, g({x: 180, y: 400, turn: -7}, block(0, 22, caps(label), 60, W, {a: 'middle', side: D, fit: 296, n: 7}))) + slam(t, 1.05, 180, 470, tag(180, 452, note, 23, {f: K, c: Y, turn: -7})));
  }},
  novel: {beats: [.3], draw(k, {value, label, note}, t) {
    const {R, A, C, W, Y, D, pane, focus, edged, slam, quake, g, tag, opened, dots, blend, rays} = k, top = [[13, 13], [347, 13], [347, 292], [13, 326]], low = [[13, 340], [347, 306], [347, 627], [13, 627]];
    return R(0, 0, 360, 640, A) + opened(k.part(t, 0, .4), pane(top, rays(180, 330, D, blend(D, C, .3), t, 14) + dots(blend(D, C, .75), 13, 170, 5.6, .4)), {h: 340}) + opened(k.part(t, .12, .4), pane(low, R(0, 300, 360, 340, C) + focus(180, 440, 130, 84, 60, W, t, .024)), {from: 'right', y: 300})
      + g(quake(t, .5), slam(t, .3, 180, 330, edged(180, 396, rising(k, value, t), 176, Y, {a: 'middle', fit: 296, e: 9}))) + slam(t, .8, 180, 440, tag(180, 424, label, 27)) + slam(t, 1.05, 180, 486, tag(180, 476, note, 19, {f: Y}));
  }},
  half: {beats: [.3], draw(k, {value, label, note}, t) {
    const {scene, plate, g, slam, T, K, Y, W, H, tag, sparks, quake, starry, pop, range} = k;
    return scene(t, {cy: 270}) + range(5).map(i => pop(t, .8 + i * .09, [54, 306, 84, 280, 180][i], [150, 132, 470, 478, 112][i], starry([54, 306, 84, 280, 180][i], [150, 132, 470, 478, 112][i], [15, 20, 18, 14, 12][i], i % 2 ? W : Y))).join('') + g(quake(t, .5, 6), sparks(t, .5, 180, 270, 150, 11) + slam(t, .3, 180, 270, g({x: 180, y: 268, turn: -3}, plate(-142, -92, 284, 184, Y) + T(0, 60, rising(k, value, t), 176, K, {a: 'middle', fit: 250}))))
      + slam(t, .8, 180, 386, tag(180, 362, label, 34, {f: W, turn: 1.6})) + slam(t, 1.05, 180, 446, tag(180, 428, note, 21, {f: H, turn: -1}));
  }},
  manga: {beats: [.3], draw(k, {value, label, note}, t) {
    const {R, W, K, P, focus, dots, edged, slam, quake, g, thrown, part} = k;
    return R(0, 0, 360, 640, W) + g(quake(t, .5, 9), focus(180, 290, 150, 170, 120, K, t, .02, part(t, 0, .35)) + dots(K, 430, 220, 0, 3.4, {p: 9, q: part(t, .2, .6)}) + g({x: 180, y: 290, turn: -6}, slam(t, .3, 0, 0, edged(0, 48, rising(k, value, t), 150, P, {a: 'middle', fit: 290, e: 13})) + thrown(t, .75, edged(0, 114, label, 46, K, {a: 'middle', fit: 290, e: 9})) + thrown(t, .95, edged(0, 158, note, 25, K, {a: 'middle', face: k.small, e: 7}), {dx: 360})));
  }},
});
