// Who is speaking: the name and the trade, under the face.
// Props: name, role (what they do), sign (one of the kit's signs, may be left out).
import {name} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.2, over: true, live: true};
export const {defaults} = name;
export const mount = make(name);
