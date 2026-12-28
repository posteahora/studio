// Two or three facts side by side. Under the face.
// Props: items ({label, value}). times: each fact.
import {facts} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.4, over: true, live: true};
export const {defaults} = facts;
export const mount = make(facts);
