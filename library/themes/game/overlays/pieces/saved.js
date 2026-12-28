// "Save this": the reel goes into the viewer's collection. Under the face.
// Props: text (two to four words), note.
import {shared} from '../../parts.js';

export const meta = {duration: 3, live: true, over: true, tall: true, says: true};
export const defaults = {text: 'Save this one', note: 'you will need it on Monday'};

export const mount = shared(defaults, {draw(k, {text, note}, t) {
  const {plate, T, M, ink, fs, ss, enter, pad, F, N, Y, H, g, part, soft, shake, is, win, sprite, pixels, wide, small} = k, y = 404, q = part(t, .55, .4), down = q < 1 ? -90 * (1 - q) ** 2 : 0, x = 24 + pad + 20, z = fs(29);
  const mark = pixels ? sprite('chest', x, y + 42, 2.9) : F([[x - 15, y + 18], [x + 15, y + 18], [x + 15, y + 62], [x, y + 50], [x - 15, y + 62]], q >= 1 ? Y : ink.dim, {stroke: N, sw: 5, under: true});
  return enter(t, 0, plate(24, y, 312, 80) + g({at: [x, y + 60], sy: q >= 1 ? 1 + .12 * Math.max(0, 1 - (t - .95) * 5) : 1}, mark) + T(x + 36, y + 36, text, z, ink.ink, {fit: 300 - 2 * pad - 44}) + M(x + 36, y + 62, note, ss(17), ink.dim, {fit: 300 - 2 * pad - 44}), {y: y + 40}) + (q > 0 && q < 1 ? g({x: 0, y: down}, k.prize(x, y + 20, 1, t)) : '');
}}, {over: true});
