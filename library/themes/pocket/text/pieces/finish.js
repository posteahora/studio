// The end of the video: what is ready and what to do now. A full screen.
// Props: images (one), title (two to four words), label (what it is), button (one to three words). times: when the title and the button are said.
import {glide, make, mix, part} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true, shot: true, person: true};
export const defaults = {images: [], title: 'It is ready', label: 'Your first reel', button: 'Save this'};

export const mount = make({defaults, beats: [.2, 1.3], options: {shot: true}, draw: {glass(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.behind(k.blur(k.live(0, 108, 1.34), 3)) + k.stood(200, q, 418) + k.in(t, .3, k.T(162, 144, p.title, 42, k.K, {a: 'middle', fit: 268}) + k.M(162, 178, p.label, 22, k.K, {a: 'middle', fit: 268})) + k.in(t, 1.3, k.pane(70, 432, 220, 56, 28) + k.app(80, 441, 38, 3, 'heart') + k.T(130, 468, p.button, 23, k.K, {fit: 146}), 1);
}, lock(k, p, t) {
  const q = glide(part(t, 0, .7)); return k.behind(k.blur(k.live(0, 108, 1.34), 3) + k.R(0, 0, 360, 640, k.G, 0, .3)) + k.in(t, .2, k.T(162, 150, p.title, 48, k.K, {a: 'middle', fit: 268}) + k.M(162, 184, p.label, 22, k.K, {a: 'middle', fit: 268})) + k.stood(200, q, 418) + k.in(t, 1.3, k.pane(36, 434, 54, 54, 27) + k.sign('heart', 63, 461, 24, k.K) + k.pane(270, 434, 54, 54, 27) + k.sign('save', 297, 461, 24, k.K) + k.pane(102, 436, 156, 50, 25) + k.T(162, 469, p.button, 22, k.K, {a: 'middle', fit: 136}), 1);
}, settings(k, p, t) {
  const q = glide(part(t, 0, .7)), y = 640 - 288 * glide(part(t, .3, .6)); return k.R(0, 0, 360, 640, k.B) + k.window(0, 0, 360, mix(640, 372, q), q) + k.raised(k.R(0, y, 360, 340, k.W, 26), {y: -4, b: 16, o: .14}) + k.R(162, y + 9, 36, 5, k.L, 3) + k.T(26, y + 52, p.title, 32, k.K, {fit: 270}) + k.M(26, y + 80, p.label, 20, k.S, {fit: 270}) + ['chat', 'up', 'heart', 'save'].map((s, i) => k.pop(t, 1 + i * .12, 60 + i * 80, y + 124, k.app(34 + i * 80, y + 98, 52, i, s))).join('') + k.in(t, 1.5, k.R(16, y + 168, 292, 52, k.Q, 16) + k.T(162, y + 202, p.button, 23, k.on(k.Q), {a: 'middle', fit: 268}), 1);
}}});
