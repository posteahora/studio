// A lens stops on one place of the user's picture; the rest goes quiet. A full screen.
// Props: images (one), label (what to notice), x, y (where the lens stops, 0 to 1). times: the lens stops.
import {look_closer} from '/library/_shared/calm/moments.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.8, opens: true, says: true, live: true};
export const {defaults} = look_closer;
export const mount = make(look_closer);
