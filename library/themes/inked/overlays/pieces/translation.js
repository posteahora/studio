// A phrase in its own language and what it means, in two balloons. Under the face.
// Props: text, meaning. times: the phrase, the meaning.
import {piece} from '../../kit.js';

export const meta = {duration: 3.6, live: true, over: true, says: true};
export const defaults = {text: '¿Me lo puede envolver?', meaning: 'Could you wrap it for me?'};

export const mount = piece(defaults, {beats: [.1, 1], draw(k, {text, meaning}, t, {left}) {
  const {is, tag, thrown, bye, Y, P, W, K, A, slam, big, badge, sign, on} = k;
  return bye(left, thrown(t, .1, tag(180, 384, text, 28, {face: big, f: is(Y, Y, Y, P), h: 54})) + thrown(t, 1, tag(184, 444, meaning, 23, {f: is(K, A, W, W), h: 46}), {dx: 360}) + slam(t, 1, 42, 440, badge(40, 440, 17, (X, Q) => sign('down', X, Q, 17, on(P), 5), P)));
}});
