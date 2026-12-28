// The 3D of the themes Comic and Manga (three/pieces): thick paper things with a heavy ink edge, under a flat light, with the user's
// pictures and reels drawn on them in the ink of the look. How a scene is written: library/_shared/solids.js. The brush is the one of
// kit.js; besides it k has
//   k.world(t)     the far ground of the look
//   k.head(...)    the heading of a full screen, k.low() where it ends
//   k.toys         the colours things take in turn
import {solids} from '/library/_shared/solids.js';
import {PI, piece} from './kit.js';

export {PI, clamp, glide, hash, land, mix, part, range, soft} from './kit.js';
export {UNIT} from '/library/_shared/solids.js';
const LOOKS = ['cover', 'novel', 'half', 'manga'], made = solids({looks: LOOKS, brush: piece.brush, settings, toys});
export const solid = (defaults, scene, options) => made(defaults, scene, options);
/** The same scene in the theme Manga. */
export const solidInManga = mount => (el, props, worn) => mount(el, props, {...worn, variant: 'manga'});

function settings(k) {
  const {is, C, A, W, K, Y, P, D, R, rays, blend, focus, black} = k;
  return {
    edge: .13, light: {sun: 1.5, air: 2.2},
    world: t => is(() => rays(180, 300, C, blend(C, W, .3), t), () => R(0, 0, 360, 640, D) + rays(180, 300, D, blend(D, C, .35), t), () => R(0, 0, 360, 640, A) + k.fan(180, 300, 16, blend(A, Y, .5), t * .05), () => R(0, 0, 360, 640, W) + focus(180, 300, 180, 220, 70, K, t, .014))(),
    toys: is([Y, P, W, D], [Y, A, C, P], [Y, P, C, W], [P, W, K, W]), floor: is(D, C, C, W),
    head: (words, t, a = .05) => words ? k.heading(t, words, a) : '',
  };
}

function toys(k, own, {plain, lit, scene, T}) {
  const {W, K, black} = k;
  return {
    /** The user's picture i in ink on a face w x h units, `over(W, H)` drawn on it; `m` is a white margin. */
    drawnOn: (i, w, h, over = () => '', {m = 0, how, paper = W} = {}) => plain(own.face(w, h, (w1, h1) => k.R(0, 0, w1, h1, paper) + k.art(i, m, m, w1 - 2 * m, h1 - 2 * m, 1, how) + (m ? k.outline(k.box(m, m, w1 - 2 * m, h1 - 2 * m), 2.6) : '') + over(w1, h1))),
    /** A face with marks of the brush that no shade falls on. */
    printed: (w, h, draw) => plain(own.face(w, h, draw)),
    /** The floor: one colour with a screen of dots. */
    ground(y, colour = k.floor) { const map = own.face(2, 2, (w, h) => k.R(0, 0, w, h, colour) + [[0, 0], [w, 0], [0, h], [w, h], [w / 2, h / 2]].map(([x, z]) => k.O(x, z, 9, black ? K : k.blend(colour, K, .22))).join('')); map.wrapS = map.wrapT = T.RepeatWrapping; map.repeat.set(100, 100); const m = new T.Mesh(new T.PlaneGeometry(260, 260), lit(map)); m.rotation.x = -PI / 2; m.position.y = y; m.receiveShadow = true; scene.add(m); return m; },
  };
}
