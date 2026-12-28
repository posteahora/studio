// The end of the video: what is ready and what to do now. A full screen.
// Props: title (two to four words), label (what it is), button (one to three words). times: when the title and the button are said.
import {glide, make, mix, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true, shot: true, person: true};
export const defaults = {title: 'It is ready', label: 'Your first reel', button: 'Save this'};

export const mount = make({defaults, beats: [.2, 1.3], options: {shot: true}, draw(k, p, t) {
  const q = glide(part(t, 0, .8)); return k.field() + k.O(180, 440, mix(420, 172, q), k.Q) + k.person(0, 0, mix(1, .8, q)) + k.in(t, .3, k.T(30, 136, p.title, 38, k.K, {fit: 300}) + k.M(30, 174, p.label, 26, k.S, {fit: 300})) + k.plate(t, {h: 58, a: 1.3}, b => k.T(b.x, b.y + 39, p.button, 29, k.CK, {fit: b.w - 40}));
}});
