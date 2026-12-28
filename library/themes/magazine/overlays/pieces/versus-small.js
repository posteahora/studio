// Two things against each other; the one you pick wins. Under the face.
// Props: names (two), pick (1 or 2, 0 for neither). times: the pick.
import {versus_small} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.2, over: true, live: true};
export const {defaults} = versus_small;
export const mount = make(versus_small);
