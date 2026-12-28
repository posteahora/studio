// What you get, as signs in bursts that stand round the speaker, behind the back.
// Props: signs (three to five of the kit's signs).
import {piece} from '../../kit.js';

export const meta = {duration: 3.4, live: true, over: true, wraps: true, person: true};
export const defaults = {signs: ['clock', 'heart', 'star', 'bolt', 'check']};

export const mount = piece(defaults, {draw(k, {signs}, t, {left}) {
  const {is, burst, sign, pop, bye, on, Y, P, C, W, K, range, g, balloon} = k, list = signs.slice(0, 5), n = list.length, at = [[56, 232], [92, 128], [180, 84], [268, 128], [304, 232]], pick = {3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 3, 4]}[n] ?? range(n);
  return bye(left, list.map((s, i) => { const [x, y] = at[pick[i]], f = [Y, is(P, W, P, W), is(W, C, W, P), is(P, W, P, W), Y][pick[i]]; return pop(t, .1 + i * .14, x, y, g({x, y: y + Math.sin(t * 2.4 + i) * 4, turn: Math.sin(t * 1.7 + i * 2) * 5}, burst(0, 0, 41, 41, f === Y && k.black ? P : f, {n: 13, seed: i + 2, drop: 4}) + sign(s, 0, 0, 31, on(f === Y && k.black ? P : f), 5.4))); }).join(''));
}});
