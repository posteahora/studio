// A piece of advice. Under the face.
// Props: title (a word), text (four to eight words).
import {tip} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.6, over: true, live: true};
export const {defaults} = tip;
export const mount = make(tip);
