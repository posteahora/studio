// What to do now, as a button that is pressed. Under the face.
// Props: text (one to three words), note, sign. times: when it is said.
import {piece} from '../../kit.js';

export const meta = {duration: 3.2, live: true, over: true};
export const defaults = {text: 'Write to me', note: 'the link is in my profile', sign: 'chat'};

export const mount = piece(defaults, {beats: [.1], draw(k, {text, note, sign: mark}, t, {left}) {
  const {is, plate, T, sign, slam, thrown, tag, bye, g, caps, sized, wide, mid, K, W, Y, P, on, sparks, line, F} = k, z = Math.min(36, sized(caps(text), 36, 210)), w = wide(caps(text), z) + 84, f = is(Y, Y, Y, P), c = on(f), press = t > 1.2 && t < 1.55 ? Math.sin((t - 1.2) / .35 * Math.PI) : 0, y = 424;
  const hand = 'M-6 22V-14A5 5 0 0 1 4 -14V2A5 5 0 0 1 13 3A5 5 0 0 1 21 6V16C21 26 16 32 8 32H2C-4 32 -10 24 -14 17A5 5 0 0 1 -6 12';
  return bye(left, slam(t, .1, 180, y, g({x: 180, y: y + press * 3, turn: is(-3, 0, -1.5, -4), s: 1 - press * .05}, plate(-w / 2, -32, w, 64, f) + sign(mark, -w / 2 + 34, 0, 29, c) + T(16, mid(z), caps(text), z, c, {a: 'middle', fit: w - 76}))) + sparks(t, 1.4, 180, y, w / 2 + 6, 14, is(W, W, K, K)) + thrown(t, .8, g({x: 180 + w / 2 - 30, y: y + 26 - press * 6, turn: -14}, k.path(hand, W, {stroke: K, sw: 4})), {dx: 120, dy: 160}) + thrown(t, .5, tag(172, 470, note, 19, {room: 280}), {dx: 0, dy: 160}));
}});
