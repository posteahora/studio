// Two sheets side by side, as high as their numbers: there and here. The heights are true to the figures. Props: amounts (two, as they are
// written: "45 €"), names (two, one word). times: when each is said.
import {amountOf} from '/library/_shared/counted.js';
import {piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {amounts: ['45 €', '29 €'], names: ['elsewhere', 'here']};

export const mount = piece(defaults, {
  draw({shadow, R, T, S, clip, N, K, M, on, ease}, {amounts, names}, t) {
    const worth = amounts.map(amountOf), most = Math.max(...worth, 1e-9), full = worth.map(v => Math.max(3, 118 * v / most)), foot = 492;
    return [0, 1].map(i => {
      const x = 24 + i * 162, h = full[i] * ease(t, i ? .9 : .15, .7), back = i ? M : N, ink = i ? on(M) : K, low = full[i] < 74;      // a low sheet has its words above it
      return shadow(x, foot - h, 150, h, .18) + R(x, foot - h, 150, h, back) + (low ? clip(x, 340, 150, foot - full[i] - 344, R(x, foot - full[i] - 68 + 80 * (1 - ease(t, i ? 1.1 : .35, .5)), 150, 60, back) + T(x + 12, foot - full[i] - 32 + 80 * (1 - ease(t, i ? 1.1 : .35, .5)), amounts[i], 30, ink, {fit: 126}) + S(x + 12, foot - full[i] - 12 + 80 * (1 - ease(t, i ? 1.1 : .35, .5)), names[i], ink, 'start', 1, {fit: 126}))
        : clip(x, foot - h, 150, h, T(x + 14, foot - full[i] + 40, amounts[i], 36, ink, {fit: 122}) + S(x + 14, foot - 12, names[i], ink, 'start', 1, {fit: 122})));
    }).join('');
  },
  beats: [.15, .9],
}, {over: true});
