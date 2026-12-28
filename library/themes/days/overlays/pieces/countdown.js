// How much time is left. Under the face.
// Props: value, unit, label. times: the figure.
import {countdown} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.2, over: true, live: true};
export const {defaults} = countdown;
export const mount = make(countdown);
