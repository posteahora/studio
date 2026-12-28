// The drawing freezes on the speaker and the arrow of the next issue comes in. For the end or a cut to the next part.
// Props: title (the words on the arrow), note. times: the arrow.
import {piece} from '../../kit.js';

export const meta = {duration: 2.8, live: true, opens: true, shot: true, person: true, says: true, freeze: true};
export const defaults = {title: 'To be continued', note: 'part two on Friday'};

export const mount = piece(defaults, {beats: [.7], draw(k, {title, note: under}, t) {
  const {is, look, live, shotDrawn, hero, R, K, W, Y, P, C, D, A, rays, blend, dots, part, g, F, T, sized, big, caps, thrown, tag, opened, flash, art, focus, mid, mark} = k, q = part(t, .12, .3), s = caps(title), z = Math.min(40, sized(s, 40, 220));
  return live() + opened(q, look === 'manga' ? R(0, 0, 360, 640, W) + focus(180, 300, 170, 230, 90, K, 0, .018) + hero() : shotDrawn(0, 0, 1 + .04 * part(t, .2, 3)) + dots(is(D, D, C, D), 340, 300, 0, 7)) + (t < .12 ? R(0, 0, 360, 640, W, 0, .85) : '') + thrown(t, .7, g({x: 0, y: 436, turn: is(-4, 0, -2, -5)}, F([[-30, -36], [290, -36], [290, -58], [350, 6], [290, 70], [290, 48], [-30, 48]], K) + F([[-30, -44], [282, -44], [282, -68], [342, -2], [282, 62], [282, 38], [-30, 38]], is(Y, Y, Y, P), {stroke: K, sw: 6}) + T(26, mid(z) - 3, s, z, k.on(is(Y, Y, Y, P)), {fit: 254}))) + (under ? thrown(t, 1.05, tag(150, 480, under, 18, {room: 260}), {dx: 360}) : '');
}}, {shot: true});
