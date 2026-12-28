// The speaker's window becomes a mark on a map and travels to a place. For a visit, a delivery, a city, an event.
// Props: place, note (the address or the hours). times: when the place is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, opens: true, says: true};
export const defaults = {place: 'Centro, Córdoba', note: 'from 9 to 18'};

export const mount = shared(defaults, {beats: [1.7], draw(k, {place, note: small}, t, {left}) {
  const {over, R, N, Y, W, S, S2, G, G2, L, B, streets, field, night, ease, along, D, frame, room, stay, bye, enter, plate, T, M, ink, fs, ss, is, g, pop, prize, F, mix, look, pad, tree, blend, rays} = k, q = stay(t, .1, .55, left), way = [[96, 330], [96, 250], [220, 250], [220, 176]], m = ease(t, .8, .9), [mx, my] = along(way, m), [x, y, w, h] = room([mx - 48, my - 122, 96, 104], q);
  const map = is(() => field(t) + tree(60, 480, 5) + tree(310, 130, 5) + tree(300, 420, 6), () => field(t) + tree(60, 480, 5) + tree(310, 130, 5) + tree(300, 420, 6), () => night(t) + streets({water: false}), () => R(0, 0, 360, 640, G) + D([[0, 330], [360, 330]], G2, 44) + D([[220, 0], [220, 640]], G2, 44) + D([[96, 0], [96, 640]], G2, 34) + D([[0, 250], [360, 250]], G2, 34), () => streets())();
  return map + D(way, N, 16, 1, {o: .5}) + D(way, look === 'quest' || look === 'platformer' ? L : W, 8, 1, {dash: [10, 9], o: .9}) + D(way, Y, 9, m) + (q > .6 ? F([[mx - 13, my - 16], [mx + 13, my - 16], [mx, my + 4]], Y, {stroke: N, sw: 6, under: true}) : '') + frame(x, y, w, h, q) + bye(left, enter(t, 1.7, plate(28, 372, 304, 108) + T(28 + pad, 372 + is(52, 50, 52, 46, 48), place, fs(30), ink.hot, {fit: 304 - 2 * pad}) + M(28 + pad, 372 + is(84, 84, 84, 80, 82), small, ss(23), ink.ink, {fit: 304 - 2 * pad}), {y: 426})) + over();
}}, {shot: true, stands: 4.4});
