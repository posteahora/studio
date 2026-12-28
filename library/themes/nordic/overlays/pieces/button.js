// A button is pressed and answers: the cursor comes, the label turns over, a tick is drawn. For booking, ordering, signing up.
// Props: label (two or three words), done (one word). times: when it is pressed.
import {WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {label: 'Book a table', done: 'Booked'};

export const mount = piece(defaults, {
  draw({G, F, D, card, R, T, K, N, M, night, on, wide, fitted, ease, part, mix}, {label, done}, t) {
    const q = ease(t, .6, .7), pressed = t > 1.35 && t < 1.55 ? .96 : 1, ok = ease(t, 1.55, .45), y = 414, h = 58, z = fitted(done, 28, 150), x = 180 - (wide(done, z) + 40) / 2;
    return G({at: [180, 443], s: pressed}, card(64, y, 232, h, ease(t, .1, .5), R(64, y + h * (1 - ok), 232, h, N) + T(180, y + 38 - h * ok, label, 28, on(M), {a: 'middle', fit: 206}) + T(x + 40, y + 38 + h * (1 - ok), done, z, K, {fit: 0}) + D(`M${x} 443L${x + 9} 452L${x + 25} 433`, ease(t, 1.9, .3), K, 2.2), M))
      + (t > .55 ? G({x: mix(330, 258, q), y: mix(560, 452, q), s: pressed, o: 1 - part(t, 2.4, .3)}, F('M0 0V23L6 18L10 27L14.5 25L10.5 16.5H18Z', WHITE) + D('M0 0V23L6 18L10 27L14.5 25L10.5 16.5H18Z', 1, night, 1.6, {join: 'round'})) : '');
  },
  beats: [1.45],
}, {over: true});
