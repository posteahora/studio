// How far a goal is: the line fills up and says what is left. Props: title, now ("7.200 €"), goal ("10.000 €"), of ("of 10.000 €"), left
// ("2.800 € to go"). times: when the amount is said, when what is left is.
import {amountOf, countUp} from '../../charts.js';
import {HAIR, piece} from '../../draw.js';

export const meta = {duration: 4.2, opens: true, says: true};
export const defaults = {title: 'Goal for the month', now: '7.200 €', goal: '10.000 €', of: 'of 10.000 €', left: '2.800 € to go'};

export const mount = piece(defaults, {
  draw({paper, titled, up, ups, R, O, K, M, grey, ease, part, clamp}, {title, now, goal, of, left}, t) {
    const whole = amountOf(goal), q = ease(t, .5, 1.6), k = q * clamp(whole ? amountOf(now) / whole : 0), y = 360;
    return paper() + titled(t, title) + up(24, 230, countUp(now, q), 66, K, t, .35) + ups(24, 262, of, K, t, .55) + R(24, y, 260, 1, grey) + R(24, y - 2, 260 * k, 5, M) + R(282.5, y - 14, HAIR, 28, K, part(t, .3, .3)) + [.25, .5, .75].map(v => R(24 + 260 * v, y - 5, 1, 10, grey)).join('') + O(24 + 260 * k, y + .5, 7, M) + ups(284, y + 48, left, K, t, 2.1, 'end');
  },
  beats: [.5, 2.1],
});
