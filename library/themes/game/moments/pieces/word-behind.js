// One very large word built behind the head of the speaker. Props: word (up to seven letters), note (a short line under it). times: the word, the note.
import {shared} from '../../parts.js';

export const meta = {duration: 4, live: true, opens: true, person: true, says: true};
export const defaults = {word: 'Profit', note: 'starts with the price'};

export const mount = shared(defaults, {beats: [.5, 1.5], draw(k, {word, note: small}, t, {left}) {
  const {live, person, X, caps, wide, big, headTop, clamp, stay, R, N, Y, bye, enter, said, fs, over, is, range, land, part, g} = k, down = clamp(196 - headTop, 0, 130) * stay(t, .1, .5, left), s = String(word).toUpperCase(), z = Math.min(is(110, 190, 110, 120, 170), 100 * 276 / Math.max(1, wide(s, 100, big))), top = clamp(headTop + clamp(196 - headTop, 0, 130), 150, 300), all = [...s], w = wide(s, z, big); let x = 180 - w / 2;
  return (down > 0 ? g({at: [0, down], sy: -1}, live(0, down)) : '') + live(0, down) + R(0, 0, 360, 640, N, 0, .34 * stay(t, .3, .4, left)) + bye(left, all.map((c, i) => { const own = wide(s.slice(0, i + 1), z, big) - wide(s.slice(0, i), z, big), at = x; x += own; const q = land(part(t, .5 + i * .07, .35)); return q <= 0 ? '' : g({at: [at + own / 2, top], s: q}, X(at, top + z * is(.3, .22, .3, .3, .28), c, z, Y, {e: 8})); }).join('')) + person(0, down) + bye(left, enter(t, 1.5, said(180, 448, small, fs(23), {h: 42}), {y: 468})) + over();
}}, {shot: true, stands: 4});
