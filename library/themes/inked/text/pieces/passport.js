// A flat, a car or a course at a glance: its picture, its price and three or four facts. A full screen.
// Props: images (one), title, price, items ({label, value}). times: the price, then the facts.
import {piece} from '../../kit.js';

export const meta = {duration: 4.6, live: true, says: true};
export const defaults = {images: [], title: 'Flat by the park', price: '$98,000', items: [{label: 'area', value: '64 m²'}, {label: 'rooms', value: '3'}, {label: 'floor', value: '5 of 9'}, {label: 'to the metro', value: '4 min'}]};

export const mount = piece(defaults, {beats: [.5, 1.3, 1.7, 2.1, 2.5], draw(k, {title, price, items}, t) {
  const {is, look, R, F, A, W, K, C, D, Y, P, H, art, pane, box, tag, slam, pop, shout, T, M, g, plate, part, opened, scene, rays, blend, focus, dots, mid, edged, on} = k, list = items.slice(0, 4), f = is(D, C, 0, W), cell = i => [28 + i % 2 * 156, 364 + Math.floor(i / 2) * 65], pic = is([[-8, -8], [368, -8], [368, 270], [-8, 330]], box(13, 13, 334, 290), box(28, 92, 304, 200), [[-8, -8], [368, -8], [368, 262], [-8, 318]]), bounds = is([-8, -8, 376, 340], [13, 13, 334, 290], [28, 92, 304, 200], [-8, -8, 376, 330]);
  const ground = is(() => rays(180, 420, D, blend(D, C, .35), t), () => R(0, 0, 360, 640, A) + pane(box(13, 315, 334, 312), R(0, 300, 360, 340, C) + dots(blend(C, W, .45), 330, 300, 0, 5)), () => scene(t), () => R(0, 0, 360, 640, W) + focus(180, 400, 180, 120, 80, K, t, .016))();
  return ground + opened(part(t, 0, .4), g({at: [180, 190], turn: is(0, 0, -1.2, 0)}, pane(pic, art(0, ...bounds, 1.02 + .06 * part(t, 0, 4.5)), 6))) + slam(t, .2, 180, 108, tag(180, 90, title, 25, {f: is(K, A, W, W), turn: is(-3, 0, -2, -4)})) + slam(t, .5, 180, 300, g({x: 180, y: 300, turn: is(-6, 0, -2, -8)}, look === 'half' ? tag(0, -34, price, 50, {face: k.big, f: Y, turn: 0, h: 68}) : shout(0, 22, price, 66, Y, {a: 'middle', fit: 300})))
    + list.map((o, i) => { const [x, y] = cell(i); return pop(t, 1.3 + i * .4, x + 74, y + 28, plate(x, y, 148, 57, is(K, A, W, W)) + T(x + 12, y + 26, o.value, 24, is(Y, K, K, K), {fit: 124}) + M(x + 12, y + 48, o.label, 18.5, is(W, H, H, P), {fit: 124})); }).join('');
}});
