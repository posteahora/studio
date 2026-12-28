// The next part of the video as the cover of an issue: its number, its name and one picture. A full screen, short.
// Props: images (one), number, label (the word before the number: Part, Lesson, Day), title (one to four words). times: when the name is said.
import {piece} from '../../kit.js';

export const meta = {duration: 2.8, live: true, says: true};
export const defaults = {images: [], number: 2, label: 'Part', title: 'The first line'};

export const mount = piece(defaults, {
  cover: {beats: [.45], draw(k, {number, label, title}, t) {
    const {art, fan, W, Y, P, C, K, D, F, lines, block, caps, slam, g, T, R, part, burst, M} = k;
    return art(0, 0, 0, 360, 640, 1.04 + .06 * part(t, 0, 3), 'colour') + k.dots(D, 330, 320, 0, 6.4) + F([[0, 84], [360, 66], [360, 188], [0, 210]], K) + F([[0, 90], [360, 72], [360, 180], [0, 202]], C) + g({x: 24, y: 164, turn: -3}, block(0, 0, `${label} ${number}`.toLocaleUpperCase(), 76, W, {side: D, n: 9, fit: 290}))
      + g({x: 180, y: 430, turn: -4}, slam(t, .45, 0, 0, lines(block, 0, 0, caps(title), 58, Y, {a: 'middle', room: 300, most: 2, lead: 1.12, side: P})));
  }},
  novel: {beats: [.45], draw(k, {number, label, title}, t) {
    const {R, A, C, D, W, Y, K, T, M, pane, box, art, opened, part, plate, lines, slam, edged, loud, focus} = k;
    return R(0, 0, 360, 640, A) + opened(part(t, 0, .4), pane(box(13, 13, 150, 330), R(0, 0, 200, 400, C) + focus(88, 190, 60, 84, 40, W, t, .03) + edged(88, 240, number, 150, Y, {a: 'middle', fit: 124, e: 9})), {w: 180}) + opened(part(t, .12, .4), pane(box(175, 13, 172, 330), art(0, 175, 13, 172, 330, 1.05)), {from: 'right', x: 170, w: 190}) + slam(t, .3, 88, 306, k.tag(88, 290, label, 20, {room: 130}))
      + opened(part(t, .25, .4), pane(box(13, 355, 334, 272), R(0, 340, 360, 300, D) + k.dots(k.blend(D, C, .5), 355, 280, 0, 5.4)), {y: 345, h: 290}) + slam(t, .45, 180, 430, lines(T, 180, 432, title, 50, W, {a: 'middle', room: 290, most: 2}));
  }},
  half: {beats: [.45], draw(k, {number, label, title}, t) {
    const {scene, g, R, F, box, art, W, K, Y, T, tag, slam, thrown, outline, lines, plate, H, C} = k;
    return scene(t, {cy: 280}) + thrown(t, .05, g({x: 180, y: 270, turn: -2.4}, R(-118, -160, 250, 336, K, 0, .3) + F(box(-126, -170, 252, 336), W, {stroke: K, sw: 5}) + k.clip(-114, -100, 228, 254, art(0, -114, -100, 228, 254, 1.05)) + outline(box(-114, -100, 228, 254), 3.5) + T(-112, -118, label, 36, H, {fit: 150}) + T(112, -118, number, 44, K, {a: 'end'}))) + slam(t, .45, 180, 424, g({x: 180, y: 424, turn: 1.4}, (() => { const z = k.sized(title, 46, 270), w = k.wide(title, z) + 36; return plate(-w / 2, -36, w, 72, Y) + T(0, z * .34, title, z, K, {a: 'middle', fit: w - 16}); })()));
  }},
  manga: {beats: [.45], draw(k, {number, label, title}, t) {
    const {R, W, K, P, F, T, M, art, pane, opened, part, g, edged, thrown, lines, slam, focus} = k;
    return R(0, 0, 360, 640, K) + opened(part(t, 0, .4), pane([[-8, 270], [368, 180], [368, 648], [-8, 648]], art(0, 0, 180, 360, 470, 1.05))) + g({x: 24, y: 218, turn: -13}, slam(t, .1, 60, -20, T(0, 0, number, 150, P, {fit: 210})) ) + g({x: 330, y: 122, turn: -13}, thrown(t, .25, T(0, 6, label, 30, W, {a: 'end', fit: 150}), {dx: 300})) + g({x: 180, y: 420, turn: -13}, thrown(t, .45, lines(edged, 0, 0, title, 46, K, {a: 'middle', room: 290, most: 2, e: 13, lead: 1.2})));
  }},
});
