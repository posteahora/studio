// Four streets are drawn and a pin comes down on the corner. For a shop, a studio, a meeting place.
// Props: place (street and number), note (how to find it). times: when the address is said.
import {WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {place: 'Elm St, 12', note: 'next to the market'};

export const mount = piece(defaults, {
  draw({shade, D, G, F, O, night, up, ups, come, ease, mix}, {place, note}, t) {
    const q = a => ease(t, a, .7), pin = come(t, .9, .45);
    return shade(350) + G({at: [0, 470], s: .8}, D('M-4 470H150', q(.1)) + D('M28 404V530', q(.2)) + D('M-4 430H118', q(.3)) + D('M118 404V530', q(.35))
      + G({x: 73, y: 450 + mix(-40, 0, pin), o: pin}, F('M0 0C-5 -11 -17 -19 -17 -33A17 17 0 0 1 17 -33C17 -19 5 -11 0 0Z', WHITE) + O(0, -33, 6, night))) + up(130, 448, place, 38, WHITE, t, 1.05) + ups(132, 476, note, WHITE, t, 1.2);
  },
  beats: [1.05],
}, {over: true});
