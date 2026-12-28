// What the speaker thinks but does not say. Under the face.
// Props: text (two to six words). times: when it is thought.
import {thinking} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3, over: true, says: true, live: true};
export const {defaults} = thinking;
export const mount = make(thinking);
