// The speaker stays in the middle while a line of years passes under them, each with its picture. For a way, a history, "how I started".
// Props: images (three of the user's own), years, notes (three each). times: when each year is said.
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {images: [], years: ['2019', '2022', '2026'], notes: ['one room', 'a studio', 'a team']};

export const mount = piece(defaults, {
  draw({paper, me, frame, ph, R, O, T, S, K, fade, bye, stay, ease, part}, {years, notes}, t, {left}) {
    const q = stay(t, .1, .8, left), last = Math.max(0, years.filter(Boolean).length - 1), s = Math.min(last, ease(t, 1.2, .8) + ease(t, 2.5, .8));
    return paper() + fade(bye(left), years.map((year, i) => { const x = 180 + (i - s) * 250; return year && x > -120 && x < 480 ? R(x - .8, 282, HAIR, 16, K) + ph(i, x - 100, 314, 200, 112) + T(x, 460, year, 40, K, {a: 'middle', fit: 200}) + S(x, 485, notes[i], K, 'middle', 1, {fit: 220}) : ''; }).join('') + R(0, 289.2, 360 * ease(t, .1, .8), HAIR, K) + O(180, 290, 5.5 * part(t, .8, .3), K)) + me(...frame([0, 0, 360, 640], [110, 84, 140, 176], q), q);
  },
  beats: [.8, 1.6, 2.9],
}, {shot: true, stands: 4.4});
