// How close a goal is, as a bar with its marks. Under the face.
// Props: label, value, of.
import {goal} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.4, over: true, live: true};
export const {defaults} = goal;
export const mount = make(goal);
