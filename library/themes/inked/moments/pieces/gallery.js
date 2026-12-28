// The user's pictures fly in and stand round the drawn speaker like panels torn from a page. A full screen.
// Props: images (four to six), title. times: the title.
import {piece} from '../../kit.js';

export const meta = {duration: 3.8, live: true, opens: true, shot: true, person: true, says: true};
export const defaults = {images: [], title: 'Forty kitchens later'};

export const mount = piece(defaults, {beats: [1.2], draw(k, {title}, t) {
  const {is, scene, shown, thrown, range, hero, tag, slam, g, land, part, C, D, Y, P, K, W, A, big, quake, sized, caps} = k, at = [[14, 84, 150, 118], [196, 92, 150, 118], [-14, 216, 126, 130], [246, 226, 128, 130], [-10, 360, 122, 120], [250, 372, 120, 118]], z = Math.min(42, sized(caps(title), 42, 290));
  return scene(t, {cy: 300, calm: true, f: is(D, C)}) + range(6).map(i => { const [x, y, w, h] = at[i], q = land(part(t, .1 + i * .1, .4)), from = [[-300, -200], [300, -200], [-320, 0], [320, 0], [-300, 260], [300, 260]][i]; return q > 0 ? g({x: from[0] * (1 - q), y: from[1] * (1 - q) + Math.sin(t * 1.5 + i) * 2.5}, shown(i, x, y, w, h, {turn: is([-7, 6, 5, -5, -4, 7][i], [-2, 2, 2, -2, -1, 2][i], [-6, 5, 4, -5, -3, 6][i], -3)})) : ''; }).join('') + hero(0, 10 + 400 * (1 - land(part(t, .3, .45))), .9, {edge: 6}) + g(quake(t, 1.35), slam(t, 1.2, 180, 440, tag(180, 412, title, z, {face: big, f: is(Y, Y, Y, P), h: z * 1.6})));
}}, {shot: true});
