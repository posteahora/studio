// The title of the video with the speaker on the cover: drawn in ink before a drawn place, or half of the frame drawn and half filmed.
// Props: images (one: the place behind the speaker), title (two to four words), second (the second row, may be left out). times: when the title is said.
import {piece} from '../../kit.js';

export const meta = {duration: 3.6, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {images: [], title: 'Three mistakes', second: 'in every sale'};

export const mount = piece(defaults, {
  cover: {beats: [.35], draw(k, {title, second}, t) {
    const {art, fan, hero, block, g, slam, quake, W, Y, C, caps, soft, part, ease} = k, up = 40 * (1 - soft(part(t, 0, .5)));
    return g(quake(t, .55, 7), art(0, -10, -10, 380, 660, 1.05 + .06 * part(t, 0, 4), 'dusk') + fan(180, 300, 15, W, t * .07, .34) + hero(0, up, 1.02, {edge: 6}) + g({x: 180, y: 440, turn: -5}, slam(t, .35, 0, -20, block(0, -6, caps(title), 58, Y, {a: 'middle', fit: 300, n: 9})) + (second ? slam(t, .7, 0, 40, block(0, 48, caps(second), 48, W, {a: 'middle', fit: 270, side: C, n: 8})) : '')));
  }},
  novel: {beats: [.5], draw(k, {title, second}, t) {
    const {R, A, K, C, W, Y, D, pane, art, box, focus, hero, opened, part, T, clip, soft, slam, person, mark} = k, q = a => part(t, a, .4);
    return R(0, 0, 360, 640, A) + opened(q(0), pane(box(13, 13, 334, 150), art(0, 13, 13, 334, 150, 1.05)), {h: 170}) + opened(q(.12), pane(box(13, 175, 84, 222), art(1, 13, 175, 84, 222)), {y: 160, h: 240}) + opened(q(.2), pane(box(109, 175, 238, 222), R(100, 170, 260, 240, C) + focus(228, 290, 92, 108, 50, W, t, .022)), {from: 'right', y: 160, h: 240}) + (t > .2 ? clip(0, 0, 360, 398, hero(48, 30 * (1 - soft(part(t, .2, .45))) - 212, .74, {edge: 4})) : '')
      + R(0, 397, 360, 640, A, 0, 1) + opened(q(.4), R(13, 409, 334, 104, K) + T(180, 460, title, 52, W, {a: 'middle', fit: 300}) + (second ? T(180, 496, second, 32, Y, {a: 'middle', fit: 280}) : ''), {y: 400, h: 120}) + opened(q(.5), pane(box(13, 525, 334, 102), art(2, 13, 525, 334, 102, 1.05)), {from: 'right', y: 515, h: 130});
  }},
  half: {beats: [.7], draw(k, {title, second}, t) {
    const {live, shotDrawn, poly, range, hash, line, W, K, Y, H, tag, slam, soft, part, g} = k, q = soft(part(t, .1, .55)), x = v => 400 - 210 * q + (v - 320) * .12, tear = range(27).map(i => [x(i / 26 * 640) + (i % 2 ? 9 : -9) * (.4 + hash(i + 3)), i / 26 * 640]), size = Math.min(50, k.sized(title, 50, 270));
    return live() + poly([[380, 0], ...tear, [380, 640]], shotDrawn()) + line(tear, W, 12) + line(tear.map(([a, b]) => [a + 6, b]), K, 3.5) + slam(t, .7, 180, 424, tag(180, 392, title, size, {f: Y, face: k.big, h: size * 1.28, turn: -3})) + (second ? slam(t, 1, 180, 478, tag(180, 452, second, Math.min(30, k.sized(second, 30, 240)), {f: W, c: H, face: k.big, h: 42, turn: 2})) : '');
  }},
  manga: {beats: [.4], draw(k, {title, second}, t) {
    const {R, W, K, Y, art, focus, hero, F, T, g, thrown, part, soft, quake} = k;
    return R(0, 0, 360, 640, W) + g({o: .4}, art(0, 0, 0, 360, 640, 1.04 + .05 * part(t, 0, 4))) + g(quake(t, .6), focus(180, 270, 172, 218, 90, K, t, .02, part(t, 0, .4)) + hero(0, 26 * (1 - soft(part(t, 0, .4))), 1.02, {edge: 6}) + thrown(t, .4, F([[-6, 424], [366, 392], [366, second ? 502 : 462], [-6, second ? 530 : 492]], K) + g({x: 180, y: 458, turn: -4.8}, T(0, second ? -4 : 6, title, 38, W, {a: 'middle', fit: 300}) + (second ? T(0, 38, second, 27, Y, {a: 'middle', fit: 270}) : ''))));
  }},
}, {shot: true});
