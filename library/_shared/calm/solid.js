// The 3D of the restrained themes: plain things without an edge, in soft light, on the theme's own ground. A theme's solid.js:
//
//   export const solid = calmSolids(brush);        import {brush} from './kit.js'
//   export const mount = solid(flip_cards);        a scene of three.js beside this file
//
// A kit whose ground is one of those colours names its own k.TOYS, and k.mat(x, y, w, h) puts paper under words that would sink in it.
// k also has k.world(t) and k.toys (the colours things take in turn); s has drawnOn, printed and ground.
import {solids} from '/library/_shared/solids.js';
import {PI} from './hand.js';

export {UNIT} from '/library/_shared/solids.js';

export function calmSolids(brush, {looks = ['only'], ...more} = {}) {
  const made = solids({looks, brush, toys, settings: k => ({edge: 0, light: {sun: 1.7, air: 2.1}, world: t => k.ground(t), toys: k.TOYS ?? [k.Q, k.K, k.B, k.W], ...more})});
  return ({defaults, scene, options}) => made(defaults, scene, options);
}

function toys(k, own, {plain, scene, T}) {
  return {
    /** The user's picture i on a face w x h units with a margin m, `over(W, H)` drawn on it. */
    drawnOn: (i, w, h, over = () => '', {m = 0, paper = k.W} = {}) => own.photo(i, w, h, (W, H) => (m ? k.R(0, 0, W, m, paper) + k.R(0, H - m, W, m, paper) + k.R(0, 0, m, H, paper) + k.R(W - m, 0, m, H, paper) : '') + over(W, H)),
    printed: (w, h, draw) => plain(own.face(w, h, draw)),
    /** Nothing but the shadow on the ground of the page. */
    ground(y) { const m = new T.Mesh(new T.PlaneGeometry(260, 260), new T.ShadowMaterial({color: k.N, opacity: .2})); m.rotation.x = -PI / 2; m.position.y = y; m.receiveShadow = true; scene.add(m); return m; },
  };
}
