// A lens runs over a drawing of the user's picture and shows it in colour under the glass; the speaker is in the corner. A full screen.
// Props: images (one), label (what to notice), x, y (where the lens stops, 0 to 1). times: the lens stops.
import {piece} from '../../kit.js';

export const meta = {duration: 3.8, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {images: [], label: 'Look at the light', x: .56, y: .36};

export const mount = piece(defaults, {beats: [1.1], draw(k, {label, x, y}, t) {
  const {is, look, art, round, O, line, K, W, A, Y, C, P, D, R, ease, mix, slam, tag, hero, big, g, dots, land, part, photo} = k, q = ease(t, .3, .8), X = mix(60, 40 + 280 * x, q), Q = mix(520, 110 + 260 * y / .6 * .6 + 20, q) - Math.sin(q * Math.PI) * 30, r = 78, z = 1.7, how = is('night', 'night', 'pale', 'screen');
  return art(0, 0, 0, 360, 640, 1, how) + dots(is(D, D, C, K), 440, 210, 0, 6.6) + g({x: 5, y: 8}, line([[X + r * .7, Q + r * .7], [X + r * 1.6, Q + r * 1.6]], K, 24, 1, {cap: 'round'}) + O(X, Q, r + 10, K)) + line([[X + r * .7, Q + r * .7], [X + r * 1.55, Q + r * 1.55]], K, 26, 1, {cap: 'round'}) + line([[X + r * .84, Q + r * .84], [X + r * 1.55, Q + r * 1.55]], is(P, P, P, P), 14, 1, {cap: 'round'}) + round(X, Q, r, g({at: [X, Q], s: 1 + .5 * q}, art(0, 0, 0, 360, 640, 1, 'colour'))) + O(X, Q, r, null, {stroke: K, sw: 18}) + O(X, Q, r, null, {stroke: is(Y, Y, Y, W), sw: 9}) + k.path(`M${X - r * .66} ${Q - r * .2}Q${X - r * .6} ${Q - r * .6} ${X - r * .2} ${Q - r * .7}`, null, {stroke: W, sw: 7}) + hero(-104, 60 + 260 * (1 - land(part(t, .15, .4))), .5, {edge: 4}) + slam(t, 1.25, 206, 424, tag(218, 398, label, 29, {face: big, f: is(Y, Y, Y, P), room: 236}));
}}, {shot: true});
