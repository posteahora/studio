// What not to do. Under the face.
// Props: title (a word), text (three to seven words).
import {warning} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.4, over: true, live: true};
export const {defaults} = warning;
export const mount = make(warning);
