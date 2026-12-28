// The end of the video: what is ready and what to do now. A full screen.
// Props: title (two to four words), label (what it is), button (one to three words). times: when the title and the button are said.
import {WIDE, X, glide, make, mix, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true, shot: true, person: true};
export const defaults = {title: 'It is ready', label: 'Your first reel', button: 'Save this'};

export const mount = make({defaults, beats: [.2, 1.3], options: {shot: true}, draw(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.squares(true) + (q < 1 ? k.window(mix(0, 40, q), mix(0, 104, q), mix(360, 240, q), mix(640, 214, q), q) : k.taped(30, 94, 260, 254, k.window(40, 104, 240, 214, 1) + k.M(160, 340, p.label, 21, k.Q, {a: 'middle', fit: 232}), -1.8)) + k.in(t, .5, k.head(X, 402, p.title, 38, k.K, {room: WIDE})) + k.in(t, 1.3, k.hi(X + 2, 462, Math.min(254, k.wide(p.button, 27, k.small)), 27, glide(part(t, 1.4, .5))) + k.M(X + 2, 462, p.button, 27, k.K, {fit: 254}), 1);
}});
