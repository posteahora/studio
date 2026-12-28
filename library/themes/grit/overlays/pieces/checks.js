// Two or three short things that are true, ticked one by one. Under the face.
// Props: items (one to three words each). times: each of them.
import {checks} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.4, over: true, live: true};
export const {defaults} = checks;
export const mount = make(checks);
