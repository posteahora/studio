// A clock drawn with one line; its hands run back to the time the thing takes now. For time saved, a deadline, "in ten minutes".
// Props: from, to (minutes, up to 720), units (two: minutes, hours), note (two or three words). times: when the new time is said.
import {HAIR, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {from: 180, to: 10, units: ['min', 'h'], note: 'every week'};

export const mount = piece(defaults, {
  draw({shade, D, G, R, T, up, ups, ease, mix, clamp}, {from, to, units, note}, t) {
    const [a, b] = [from, to].map(v => clamp(v, 0, 720)), q = ease(t, .1, .7), minutes = mix(a, b, ease(t, .9, 1.2)), hand = (turn, long, o) => D(`M82 446L${82 + long * Math.sin(turn)} ${446 - long * Math.cos(turn)}`, 1, WHITE, HAIR, {o});
    const whole = Math.round(minutes / (Math.abs(a - b) > 30 ? 5 : 1)) * (Math.abs(a - b) > 30 ? 5 : 1), now = minutes === b ? b : whole, said = now >= 60 && now % 60 === 0 ? `${now / 60} ${units[1]}` : now >= 90 ? `${Math.floor(now / 60)} ${units[1]}` : `${now} ${units[0]}`;
    return shade() + D('M82 400A46 46 0 1 1 81.9 400', q) + [0, 90, 180, 270].map(v => G({at: [82, 446], turn: v}, R(81.2, 400, HAIR, 7, WHITE, q))).join('') + hand(minutes / 360 * Math.PI, 24, q) + hand(minutes / 30 * Math.PI, 36, q) + up(148, 452, said, 50, WHITE, t, .4) + ups(150, 480, note, WHITE, t, .6);
  },
  beats: [2],
}, {over: true});
