// A new word as a card: the word, how it sounds, what it means and a phrase with it. A full screen.
// Props: word, sound (may be left out), meaning, example (may be left out). times: when the meaning is said, when the phrase is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, says: true};
export const defaults = {word: 'aprovechar', sound: 'a-pro-ve-CHAR', meaning: 'to make the most of', example: 'Aprovecha la luz de la mañana'};
const AT = [1.5, 2.5];

export const mount = shared(defaults, {beats: AT, draw(k, {word, sound, meaning, example}, t) {
  const {scene, over, plate, T, M, R, ink, fs, ss, lines, slide, pop, prize, pad, enter, part, soft, is, typed, badge, small, lit, Y, on, wide} = k, x = 28 + pad, room = 304 - 2 * pad, y0 = 112, turn = soft(part(t, AT[0], .35)), z = fs(48), lead = is(1.5, .92, 1.5, 1.06, 1);
  return scene(t, {calm: true}) + enter(t, .05, plate(28, y0, 304, 372), {y: 300}) + slide(t, .3, 0, 20, T(x, y0 + 74, word, z, ink.hot, {fit: room})) + (sound ? slide(t, .5, 0, 16, badge(x + 13, y0 + 107, 12, 'play') + M(x + 38, y0 + 107 + ss(22) * is(.5, .3, .5, .36, .36), typed(sound, t, .6, 24), ss(22), ink.dim, {of: sound, fit: room - 38})) : '')
    + R(x, y0 + 142, room * turn, 4, ink.ink, 0, .22) + slide(t, AT[0], -30, 0, lines(T, x, y0 + 186, meaning, fs(33), ink.ink, {room, most: 2, lead})) + (example ? slide(t, AT[1], 0, 24, R(x, y0 + 262, 5, 82, Y) + lines(M, x + 18, y0 + 290, example, ss(23), ink.ink, {room: room - 18, most: 3, lead: is(1.6, 1, 1.6, 1.16, 1.16)})) : '') + pop(t, AT[0] + .3, 318, y0 + 6, prize(318, y0 + 6, 1.4, t)) + over();
}});
