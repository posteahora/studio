// How far it is from one place to another. Under the face.
// Props: from, to, value. times: the figure.
import {distance} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.4, over: true, live: true};
export const {defaults} = distance;
export const mount = make(distance);
