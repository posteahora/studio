// Something reached: a sign and its name. Under the face.
// Props: title (one to three words), label (a word), sign.
import {award} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3, over: true, live: true};
export const {defaults} = award;
export const mount = make(award);
