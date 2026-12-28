// The picture stops, becomes a print in the album and the game says it is saved. For "save this". Props: words, note. times: when it stops.
import {shared} from '../../parts.js';

export const meta = {duration: 4, live: true, opens: true, freeze: [.8], says: true};
export const defaults = {words: 'Save it', note: 'the list is in the caption'};

export const mount = shared(defaults, {beats: [.8], draw(k, {words, note: small}, t, {left}) {
  const {scene, over, frame, room, stay, bye, flash, X, note, fs, W, Y, badge, pop, land, gauge, part, slide, look, g, soft} = k, q = stay(t, .85, .5, left), [x, y, w, h] = room([56, 96, 248, 260], q);
  return (q > .001 ? scene(t, {calm: true}) : '') + g({at: [180, 220], turn: -3 * q}, frame(x, y, w, h, q)) + flash(t, .8, .8) + bye(left, pop(t, 1.45, 296, 352, badge(296, 352, 27, 'check', Y)) + slide(t, 1.3, 0, 30, X(28, 430, words, fs(42), W, {fit: 304, e: 6}) + note(28, 468, small, 23, W, {fit: 304}))) + over();
}}, {shot: true, stands: 4, stops: [.8]});
