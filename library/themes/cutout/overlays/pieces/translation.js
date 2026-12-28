// A phrase in its own language and what it means, one above the other. Under the face.
// Props: text, meaning. times: the phrase, the meaning.
import {translation} from '/library/_shared/calm/overlays.js';
import {make} from '../../kit.js';

export const meta = {duration: 3.6, over: true, says: true, live: true};
export const {defaults} = translation;
export const mount = make(translation);
