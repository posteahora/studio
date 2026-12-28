// An app or a shop with its sign, stars and a button that is pressed. Under the face.
// Props: name, text (what it does), stars (1 to 5; 0 for none), button, images (its sign). times: when the button is pressed.
import {shared} from '../../parts.js';

export const meta = {duration: 3.8, live: true, over: true, tall: true, says: true};
export const defaults = {name: 'Menu in a link', text: 'for cafes and bakeries', stars: 5, button: 'Get', images: []};
const AT = [1.8];

export const mount = shared(defaults, {beats: AT, draw(k, {name, text, stars, button}, t) {
  const {plate, photo, clip, T, M, ink, fs, ss, enter, pad, is, range, pop, star, gold, look, Y, on, mid, part, soft, finger, g, wide, G} = k, h = 100, y = 488 - h, e = is(11, 14, 11, 12, 12), s = h - 2 * e, x = 24 + e + is(0, 0, 0, 0, 5), tx = x + s + 14, z = fs(20), bw = Math.min(96, Math.max(62, wide(button, z) + 26)), bx = 336 - e - bw, room = bx - tx - 10, hit = Math.sin(Math.PI * part(t, AT[0], .3)), n = Math.max(0, Math.min(5, Math.round(Number(stars) || 0)));
  return enter(t, 0, plate(24, y, 312, h) + clip(x, y + e, s, s, photo(0, x, y + e, s, s, 1.15), is(0, 0, 0, 16, 0)) + T(tx, y + 34, name, fs(22), ink.ink, {fit: 336 - pad - tx}) + M(tx, y + 54, text, ss(16), ink.dim, {fit: 336 - pad - tx}) + range(n).map(i => pop(t, .4 + i * .09, tx + 9 + i * 20, y + 77, look === 'mobile' || look === 'world' ? gold(tx + 9 + i * 20, y + 76, 8, Y, 2) : star(tx + 9 + i * 20, y + 77, 1.7))).join('') + g({at: [bx + bw / 2, y + 77], s: 1 - .1 * hit}, (look === 'quest' ? k.block : plate)(bx, y + 65, bw, 25, t > AT[0] + .15 ? G : Y) + T(bx + bw / 2 + is(0, 0, 0, 0, 3), y + 77 + mid(z * .8), button, z * .8, on(t > AT[0] + .15 ? G : Y), {a: 'middle', fit: bw - 14})), {y: y + h / 2}) + (t > AT[0] - .4 && t < AT[0] + .8 ? k.slide(t, AT[0] - .4, 30, 60, finger(bx + bw * .5, y + 80 - 5 * hit, .6), .35) : '');
}}, {over: true});
