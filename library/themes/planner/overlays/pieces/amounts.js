// How much of what: a short table for a recipe or an estimate. Under the face.
// Props: items (up to four {label, value}). times: each row.
import {amounts} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.6, over: true, live: true};
export const {defaults} = amounts;
export const mount = make(amounts);
