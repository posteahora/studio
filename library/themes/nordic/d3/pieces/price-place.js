// Where a price stands among the others: a point travels along the scale to its place. Props: title, low, high (the ends of the scale, as they are
// written: "18 €"), others (the other prices, numbers in one string), price ("29 €"), name (whose it is). times: when the scale is said, when the price is.
import {amountOf, countUp, listOf} from '../../charts.js';
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'Prices in the area', low: '18 €', high: '48 €', others: '24 33 38 42', price: '29 €', name: 'ours'};

export const mount = piece(defaults, {
  draw({paper, titled, ups, R, O, T, K, M, small, quiet, wide, ease, part, mix, clamp}, {title, low, high, others, price, name}, t) {
    const [a, b, own] = [low, high, price].map(amountOf), X = v => 24 + 260 * clamp((v - a) / Math.max(1e-9, b - a)), y = 330, now = mix(b, own, ease(t, 1.1, .9)), half = wide(price, 72) / 2, place = clamp(X(own), 60, 248);
    return paper() + titled(t, title) + R(24, y, 260 * ease(t, .3, .7), HAIR, K) + [a, ...listOf(others, 12), b].map((v, i) => R(X(v) - (v === b ? HAIR : 0), y - 10, HAIR, 20, quiet, part(t, .5 + i * .07, .2))).join('') + small(24, y + 36, low, quiet, 'start', part(t, .6, .3) * (place < 110 ? 1 - part(t, 1.9, .2) : 1)) + small(284, y + 36, high, quiet, 'end', part(t, .6, .3) * (place > 200 ? 1 - part(t, 1.9, .2) : 1))
      + (t > 1 ? O(X(now), y + .8, 9 * part(t, 1, .25), M) + T(clamp(X(now), 24 + half, 284 - half), y - 34, own ? countUp(price, now / own) : price, 72, K, {a: 'middle', o: part(t, 1, .3), fit: 250}) : '') + ups(place, y + 36, name, K, t, 2, 'middle');
  },
  beats: [.3, 2],
});
