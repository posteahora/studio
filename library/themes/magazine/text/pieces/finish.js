// The end of the video: what is ready and what to do now. A full screen.
// Props: title (two to four words), label (what it is), button (one to three words). times: when the title and the button are said.
import {glide, make, mix, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true, shot: true, person: true};
export const defaults = {title: 'It is ready', label: 'Your first reel', button: 'Save this'};

export const mount = make({defaults, beats: [.2, 1.3], options: {shot: true}, draw(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.R(0, 0, 360, 640, k.Q) + k.person(0, 0, mix(1, .8, q)) + k.in(t, .2, k.T(180, 146, p.title, 56, k.on(k.Q), {a: 'middle', fit: 304}) + k.M(180, 186, p.label, 28, k.on(k.Q), {a: 'middle', fit: 300})) + k.plate(t, {h: 58, a: 1.3}, b => k.T(b.x, b.y + 40, p.button, 31, k.CK, {fit: b.w - 50}) + k.sign('save', b.x + b.w - 14, b.y + 30, 26, k.CK));
}});
