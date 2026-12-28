// Who is speaking: the name and the trade, under the face.
// Props: name, role (what they do), sign (one of the kit's signs, may be left out).
import {piece} from '../../kit.js';

export const meta = {duration: 3.2, live: true, over: true};
export const defaults = {name: 'Vera Soto', role: 'ceramics teacher', sign: 'star'};

export const mount = piece(defaults, {draw(k, {name, role, sign: mark}, t, {left}) {
  const {is, tag, tagWide, badge, sign, slam, thrown, bye, big, Y, P, K, W, on, caps, wide, sized} = k, z = Math.min(38, sized(caps(name), 38, 270)), w = Math.min(312, tagWide(name, z, big)), x = 34 + w / 2, turn = is(-3, 0, -1.6, -4);
  return bye(left, thrown(t, .1, tag(x, 414, name, z, {face: big, f: is(Y, Y, Y, P), turn})) + thrown(t, .28, tag(Math.min(326 - tagWide(role, 21) / 2, 58 + tagWide(role, 21) / 2), 462, role, 21, {f: is(K, k.A, W, W), turn}), {dx: 360}) + (mark ? slam(t, .45, 34 + w, 412, badge(26 + w, 414, 20, (X, Q) => sign(mark, X, Q, 21, on(is(P, P, P, W))), is(P, P, P, W))) : ''));
}});
