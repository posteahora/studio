// The picture stops, shrinks to a print and gets a caption: the thing to remember. Props: words (two or three), note. times: when it stops.
import {piece} from '../../draw.js';

export const meta = {duration: 4.4, live: true, opens: true, freeze: [1.1], says: true};
export const defaults = {words: 'Save this', note: 'you will need it'};

export const mount = piece(defaults, {
  draw({paper, me, at, shadow, frame, R, W, K, up, ups, fade, bye, stay, part}, {words, note}, t, {left}) {
    const q = stay(t, 1.1, .6, left), [x, y, w, h] = frame([0, 0, 360, 640], [52, 84, 256, 316], q), show = () => me(x, y, w, h, q), flash = t < 1.1 ? 0 : 1 - part(t, 1.1, .3);
    return paper() + (q > 0 ? shadow(x, y, w, h, .2 * q) : '') + (t < 1.1 || left < .5 ? show() : at(0, show)) + R(x, y, w, h, W, .75 * flash) + fade(bye(left), up(52, 452, words, 44, K, t, 1.6, {fit: 280}) + ups(53, 480, note, K, t, 1.8, 'start', {fit: 280}));
  },
  beats: [1.1],
}, {shot: true, stands: 4.4, stops: [1.1]});
