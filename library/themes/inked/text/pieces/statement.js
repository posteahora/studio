// The main thought, a row at a time, its accent in the strong colour. A full screen.
// Props: text (three to seven words), accent (a word or two of it). times: when the thought starts.
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, says: true};
export const defaults = {text: 'Start before you are ready', accent: 'ready'};

export const mount = piece(defaults, {beats: [.25], draw(k, {text, accent}, t) {
  const {is, look, C, D, W, K, A, Y, P, H, R, blend, rays, dots, focus, pane, box, balloon, thoughts, block, edged, T, plate, F, g, slam, thrown, part, quake, wide} = k, w = thoughts(text, accent, is(66, 50, 54, 50), is(296, 236, 286, 300)), n = w.rows.length, z = w.size, step = z * is(1.16, 1.05, 1.42, 1.24), top = 296 - (n - 1) * step / 2, a = i => .25 + i * .2;
  const ground = is(() => rays(180, 296, D, blend(D, C, .45), t) + dots(C, 380, 270, 0, 6, {q: part(t, 0, .6)}), () => R(0, 0, 360, 640, A) + pane(box(13, 13, 334, 614), R(0, 0, 360, 640, C) + dots(blend(C, W, .45), 13, 620, 4.6, .6)), () => k.scene(t), () => R(0, 0, 360, 640, K) + focus(180, 296, 190, 200, 80, W, t, .012))();
  return ground + g(quake(t, a(n - 1) + .2), (look === 'novel' ? slam(t, .1, 180, 290, balloon(180, 290, 152, 60 + n * step / 2, 252, 470 + n * 8)) : '') + w.rows.map(([s, lit], i) => { const y = top + i * step; return slam(t, a(i), 180, y, is(() => g({x: 180, y, turn: -5}, block(0, z * .33, s, lit ? z * 1.12 : z, lit ? Y : W, {side: lit ? P : C, a: 'middle', fit: 300})), () => T(180, y + z * .34, s, z, lit ? H : K, {a: 'middle', fit: 246}),
    () => { const ww = wide(s, z) + 34; return g({x: 180, y, turn: i % 2 ? 1.8 : -2}, plate(-ww / 2, -z * .66, ww, z * 1.32, lit ? Y : W) + T(0, z * .34, s, z, K, {a: 'middle', fit: ww - 10})); }, () => g({x: 180, y, turn: -6}, lit ? F([[-(wide(s, z) / 2 + 18), -z * .66], [wide(s, z) / 2 + 26, -z * .66], [wide(s, z) / 2 + 16, z * .66], [-(wide(s, z) / 2 + 28), z * .66]], P) + T(0, z * .35, s, z, k.on(P), {a: 'middle', fit: 310}) : T(0, z * .35, s, z, W, {a: 'middle', fit: 310})))()); }).join(''));
}});
