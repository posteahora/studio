// The end of the video: what is ready and what to do now. A full screen.
// Props: title (two to four words), label (what it is), button (one to three words). times: when the title and the button are said.
import {glide, make, mix, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true, shot: true, person: true};
export const defaults = {title: 'It is ready', label: 'Your first reel', button: 'Save this'};

export const mount = make({defaults, beats: [.2, 1.3], options: {shot: true}, draw: {parchment(k, p, t) {
  const q = glide(part(t, 0, .7)), y = 214, w = 270; return k.sheet() + (q < 1 ? k.within(k.oval(mix(-240, 45, q), mix(-300, y, q), mix(840, w, q), mix(1240, 336, q)), k.window(45, y, w, 336, q)) : k.inOval(45, y, w, 336, k.me(45, y, w, 336), 5)) + k.in(t, .5, k.T(180, 142, p.title, 43, k.K, {a: 'middle', fit: 300}) + k.M(180, 178, p.label, 28, k.Q, {a: 'middle', fit: 300, font: k.quill})) + k.plate(t, {h: 58, w: 250, a: 1.3, foot: 488}, b => k.T(180, b.y + 39, p.button, 30, k.CK, {a: 'middle', fit: 210}));
}, castle(k, p, t) {
  const q = glide(part(t, 0, .7)), y = 196; return k.night() + (q < 1 ? k.within(k.arch(mix(-200, 48, q), mix(-420, y, q), mix(760, 264, q), mix(1100, 460, q)), k.window(48, y + 8, 264, 436, q)) : k.gate(48, y, 264, k.me(48, y + 8, 264, 436))) + k.candle(26, 330, .95, t) + k.candle(334, 366, .95, t + 2) + k.in(t, .4, k.T(180, 138, p.title, 43, k.Q, {a: 'middle', fit: 300}) + k.M(180, 172, p.label, 25, k.K, {a: 'middle', fit: 300})) + k.in(t, 1.3, k.tag(180, 474, p.button, 28, {a: 'middle'}), 1);
}, gazette(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.paper() + k.masthead(t) + k.window(mix(0, 42, q), mix(0, 222, q), mix(360, 276, q), mix(640, 354, q), 1) + (q >= 1 ? k.outline(42, 222, 276, 354, k.K, 2.4, 0) : '') + k.in(t, .4, k.T(180, 162, p.title, 46, k.K, {a: 'middle', fit: 300}) + k.M(180, 198, p.label, 26, k.Q, {a: 'middle', fit: 300, font: k.quill})) + k.columns(592) + k.plate(t, {h: 58, w: 230, a: 1.3, foot: 488}, b => k.T(180, b.y + 39, p.button, 27, k.CK, {a: 'middle', fit: 196}));
}}});
